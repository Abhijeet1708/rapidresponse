"use client";

import { useState, useRef } from 'react';
import { Mic, Square, Trash2 } from 'lucide-react';

interface AudioRecorderProps {
  onAudioRecorded: (blob: Blob | null) => void;
}

export default function AudioRecorder({ onAudioRecorded }: AudioRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
        onAudioRecorded(audioBlob);
      };

      mediaRecorder.start();
      setIsRecording(true);

      // Auto-stop after 60 seconds
      setTimeout(() => {
        if (mediaRecorder.state === 'recording') {
          stopRecording();
        }
      }, 60000);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Microphone access denied or unavailable.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }
  };

  const deleteRecording = () => {
    setAudioUrl(null);
    onAudioRecorded(null);
    chunksRef.current = [];
  };

  return (
    <div className="flex items-center gap-4 bg-white p-3 rounded-md border border-navy/10">
      {!audioUrl ? (
        <>
          <button
            type="button"
            onClick={isRecording ? stopRecording : startRecording}
            className={`flex items-center justify-center w-12 h-12 rounded-full transition-colors ${
              isRecording ? 'bg-status-red text-white animate-pulse' : 'bg-slate-100 text-navy hover:bg-slate-200'
            }`}
          >
            {isRecording ? <Square size={20} className="fill-current" /> : <Mic size={24} />}
          </button>
          <div className="flex-1 text-sm text-status-slate font-medium">
            {isRecording ? 'Recording... (Max 60s)' : 'Add Voice Note'}
          </div>
        </>
      ) : (
        <>
          <audio src={audioUrl} controls className="h-10 flex-1 max-w-[200px]" />
          <button type="button" onClick={deleteRecording} className="text-status-red p-2 hover:bg-status-red/10 rounded-full transition-colors">
            <Trash2 size={20} />
          </button>
        </>
      )}
    </div>
  );
}
