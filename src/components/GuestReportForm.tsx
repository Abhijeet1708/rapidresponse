"use client";

import { useState } from 'react';
import { Camera, AlertCircle, Phone, ArrowRight, ShieldAlert, Zap, Droplet, Users, Flame, Plus } from 'lucide-react';
import MapWrapper from '@/components/MapWrapper';
import AudioRecorder from '@/components/AudioRecorder';

const CATEGORIES = [
  { id: 'Medical', icon: Phone, color: 'border-status-red text-status-red bg-status-red/5' },
  { id: 'Fire', icon: Flame, color: 'border-status-amber text-status-amber bg-status-amber/5' },
  { id: 'Security Threat', icon: ShieldAlert, color: 'border-navy text-navy bg-navy/5' },
  { id: 'Assault', icon: Users, color: 'border-status-red text-status-red bg-status-red/5' },
  { id: 'Flood', icon: Droplet, color: 'border-status-slate text-status-slate bg-status-slate/5' },
  { id: 'Power Failure', icon: Zap, color: 'border-status-amber text-status-amber bg-status-amber/5' },
  { id: 'Other', icon: AlertCircle, color: 'border-navy text-navy bg-navy/5' },
];

export default function GuestReportForm({ propertyId }: { propertyId: string }) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState<{ x: number; y: number } | null>(null);
  const [photo, setPhoto] = useState<File | null>(null);
  const [audio, setAudio] = useState<Blob | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCategory) {
      alert("Please select an emergency category.");
      return;
    }
    setIsSubmitting(true);
    
    // MOCK SUBMISSION TO SUPABASE for MVP
    // In actual implementation, we would upload media to Storage, then insert to Incidents table.
    setTimeout(() => {
      setSubmittedId(`INC-${Math.floor(Math.random() * 10000)}`);
      setIsSubmitting(false);
    }, 1500);
  };

  if (submittedId) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] text-center p-6 space-y-6">
        <div className="w-20 h-20 bg-status-green/10 text-status-green rounded-full flex items-center justify-center mb-4">
          <AlertCircle size={40} />
        </div>
        <h1 className="text-3xl font-black text-navy uppercase tracking-tight">Report Received</h1>
        <p className="text-base text-status-slate max-w-md">Your incident has been transmitted to on-duty staff. Help is being dispatched immediately.</p>
        <div className="bg-white border-2 border-navy p-6 w-full max-w-sm flex justify-between items-center shadow-[4px_4px_0px_#0B1F3A]">
          <span className="font-bold text-status-slate uppercase text-sm">Ref Number</span>
          <span className="font-black text-navy text-2xl tracking-widest">{submittedId}</span>
        </div>
        <div className="flex items-center gap-3 bg-status-amber/10 border-l-4 border-status-amber p-4 w-full max-w-sm mt-8">
          <div className="w-3 h-3 bg-status-amber rounded-full animate-pulse flex-shrink-0" />
          <span className="text-sm font-bold text-navy uppercase tracking-wide">Connecting Staff...</span>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="p-4 sm:p-6 lg:p-8 max-w-2xl mx-auto space-y-8 pb-32">
      <header className="mb-8 border-b-2 border-navy pb-6 pt-4">
        <h1 className="text-4xl font-black text-navy tracking-tighter uppercase">Emergency Report</h1>
        <p className="text-base font-medium text-status-slate mt-2">Transmit priority alert to on-duty staff.</p>
      </header>

      {/* Categories */}
      <section className="space-y-4">
        <h2 className="text-sm font-black uppercase text-status-slate tracking-widest">1. Select Emergency Type</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {CATEGORIES.map(cat => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex flex-col items-center p-4 border-2 transition-all duration-75 active:scale-[0.98] ${
                  isSelected ? `bg-navy border-navy text-white shadow-[4px_4px_0px_rgba(220,38,38,1)]` : `bg-white ${cat.color} hover:bg-slate-50`
                }`}
              >
                <cat.icon size={32} className={`mb-2 ${isSelected ? 'text-white' : ''}`} />
                <span className="font-bold text-sm tracking-tight">{cat.id}</span>
              </button>
            )
          })}
        </div>
      </section>

      {/* Location */}
      <section className="space-y-4">
        <h2 className="text-sm font-black uppercase text-status-slate tracking-widest flex justify-between">
          <span>2. Pin Location</span>
          {location && <span className="text-navy">LOCKED</span>}
        </h2>
        <MapWrapper 
          floorMapUrl="https://placehold.co/800x600/e2e8f0/0f172a?text=VENUE+FLOOR+PLAN" 
          onLocationSelect={(x, y) => setLocation({ x, y })}
        />
      </section>

      {/* Details */}
      <section className="space-y-4">
        <h2 className="text-sm font-black uppercase text-status-slate tracking-widest">3. Additional Details (Optional)</h2>
        <textarea 
          placeholder="Briefly describe the situation..."
          className="w-full bg-white border-2 border-navy/20 p-4 font-medium text-navy placeholder:text-status-slate focus:border-navy focus:outline-none transition-colors rounded-none min-h-[100px]"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AudioRecorder onAudioRecorded={setAudio} />
          <label className="flex items-center gap-4 bg-white p-3 rounded-md border border-navy/10 cursor-pointer hover:bg-slate-50 transition-colors">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 text-navy">
              <Camera size={24} />
            </div>
            <div className="flex-1 text-sm text-status-slate font-medium truncate">
              {photo ? photo.name : 'Attach Photo'}
            </div>
            <input type="file" accept="image/*" className="hidden" onChange={(e) => setPhoto(e.target.files?.[0] || null)} />
          </label>
        </div>
      </section>

      {/* Fixed Submit Footer */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-nearWhite border-t-2 border-navy/10 shadow-[0_-10px_20px_rgba(0,0,0,0.05)] z-50">
        <div className="max-w-2xl mx-auto">
          <button 
            type="submit"
            disabled={isSubmitting || !selectedCategory}
            className={`w-full flex items-center justify-center gap-3 p-5 font-black text-xl uppercase tracking-widest transition-all
              ${!selectedCategory 
                ? 'bg-slate-200 text-status-slate cursor-not-allowed' 
                : 'bg-status-red text-white hover:bg-red-700 shadow-[0_4px_0px_#991b1b] active:translate-y-[4px] active:shadow-none'
              }
            `}
          >
            {isSubmitting ? (
              <span className="animate-pulse">Transmitting...</span>
            ) : (
              <>
                <AlertCircle size={28} />
                Transmit Alert
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
