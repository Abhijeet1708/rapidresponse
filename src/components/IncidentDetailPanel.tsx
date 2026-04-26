"use client";

import { useState } from 'react';
import { X, Send, PhoneCall, CheckCircle, ShieldAlert, AlertCircle, Clock, MapPin } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface Incident {
  id: string;
  category: string;
  status: string;
  created_at: string;
  location_details?: string;
  description?: string;
}

interface DetailPanelProps {
  incident: Incident;
  onClose: () => void;
  onUpdateStatus: (id: string, status: string) => void;
}

export default function IncidentDetailPanel({ incident, onClose, onUpdateStatus }: DetailPanelProps) {
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<{sender: string, text: string, time: Date}[]>([
    { sender: 'System', text: 'Incident initialized and broadcasted.', time: new Date() }
  ]);

  const sendMsg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setMessages([...messages, { sender: 'Operator', text: chatInput, time: new Date() }]);
    setChatInput('');
  };

  const statusColors: Record<string, string> = {
    'Reported': 'bg-status-amber text-status-amber',
    'Acknowledged': 'bg-navy text-navy',
    'Responding': 'bg-navy text-navy',
    'Escalated': 'bg-status-red text-status-red',
    'Resolved': 'bg-status-green text-status-green',
  };

  return (
    <div className="absolute inset-y-0 right-0 w-full md:w-[480px] bg-nearWhite border-l-4 border-navy shadow-[-10px_0px_20px_rgba(0,0,0,0.1)] flex flex-col z-40 transform transition-transform">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b-2 border-navy border-opacity-20 bg-white">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className={`w-3 h-3 rounded-full ${statusColors[incident.status]?.split(' ')[0]} animate-pulse`} />
            <span className="text-xs font-black uppercase tracking-widest text-status-slate">ID: {incident.id.substring(0,8)}</span>
          </div>
          <h2 className="text-2xl font-black text-navy uppercase">{incident.category}</h2>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-slate-100 text-navy transition-colors">
          <X size={24} />
        </button>
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-2 gap-[1px] bg-navy/20 border-b-2 border-navy/20">
        <div className="bg-white p-3">
          <div className="flex items-center gap-1 text-xs font-black uppercase text-status-slate mb-1">
            <Clock size={12} /> Time Elapsed
          </div>
          <div className="font-mono text-base font-bold text-navy">
            {formatDistanceToNow(new Date(incident.created_at))} ago
          </div>
        </div>
        <div className="bg-white p-3">
          <div className="flex items-center gap-1 text-xs font-black uppercase text-status-slate mb-1">
            <MapPin size={12} /> Location
          </div>
          <div className="font-bold text-base text-navy truncate">
            {incident.location_details || 'Map Pinned'}
          </div>
        </div>
      </div>

      {/* Description */}
      {incident.description && (
        <div className="p-4 bg-white border-b-2 border-navy/20">
          <div className="text-xs font-black uppercase text-status-slate mb-2">Submitter Notes</div>
          <p className="text-sm font-medium text-navy">{incident.description}</p>
        </div>
      )}

      {/* Actions */}
      <div className="p-4 bg-slate-50 border-b-2 border-navy/20 flex flex-col gap-2">
        <label className="text-xs font-black uppercase text-status-slate tracking-widest">Update Operational Status</label>
        <select 
          className="w-full bg-white border-2 border-navy p-2 text-sm font-bold uppercase cursor-pointer outline-none"
          value={incident.status}
          onChange={(e) => onUpdateStatus(incident.id, e.target.value)}
        >
          <option value="Reported">Reported (Unacknowledged)</option>
          <option value="Acknowledged">Acknowledged</option>
          <option value="Responding">Responding (En Route)</option>
          <option value="Escalated">Escalated (Critical)</option>
          <option value="Resolved">Resolved</option>
        </select>
        
        {incident.status !== 'Resolved' && (
          <button className="flex items-center justify-center gap-2 w-full mt-2 bg-status-red text-white p-3 font-black uppercase tracking-widest hover:bg-red-700 transition-colors shadow-[2px_2px_0px_#991b1b] active:translate-y-1 active:shadow-none">
            <PhoneCall size={18} /> Direct Escalate to 911
          </button>
        )}
      </div>

      {/* Chat Thread */}
      <div className="flex-1 overflow-y-auto p-4 bg-nearWhite space-y-3">
        <div className="text-xs font-black uppercase text-status-slate text-center tracking-widest border-b border-navy/10 pb-2 mb-4">Live Tactical Comms</div>
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex flex-col ${msg.sender === 'System' ? 'items-center text-center' : 'items-start'}`}>
            <span className="text-[10px] font-black uppercase text-status-slate mb-1">{msg.sender} • {msg.time.toLocaleTimeString()}</span>
            <div className={`text-sm font-medium p-3 ${msg.sender === 'System' ? 'text-status-slate border border-dashed border-status-slate/30' : 'bg-white border-l-2 border-navy text-navy w-[80%] shadow-sm'}`}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Chat Input */}
      <form onSubmit={sendMsg} className="p-3 bg-white border-t-2 border-navy/20 flex gap-2">
        <input 
          type="text" 
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          placeholder="Transmit update..." 
          className="flex-1 border-2 border-navy/20 p-2 text-sm font-medium focus:border-navy outline-none"
        />
        <button type="submit" className="bg-navy text-white px-4 hover:bg-slate-800 transition-colors">
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}
