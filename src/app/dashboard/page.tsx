"use client";

import { useState, useEffect } from 'react';
import MapWrapper from '@/components/MapWrapper';
import IncidentDetailPanel from '@/components/IncidentDetailPanel';
import { ShieldAlert, MapPin, Clock, AlertTriangle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

// MOCK DATA for MVP display
const MOCK_INCIDENTS = [
  { id: 'INC-9012', category: 'Medical', status: 'Reported', created_at: new Date(Date.now() - 45000).toISOString(), location_details: 'Pool Deck', description: 'Guest collapsed, unresponsive.' },
  { id: 'INC-8441', category: 'Fire', status: 'Responding', created_at: new Date(Date.now() - 300000).toISOString(), location_details: 'Kitchen 2', description: 'Small grease fire, contained.' },
  { id: 'INC-7128', category: 'Security Threat', status: 'Acknowledged', created_at: new Date(Date.now() - 120000).toISOString(), location_details: 'Lobby', description: 'Intoxicated individual causing disturbance.' },
];

export default function DashboardPage() {
  const [incidents, setIncidents] = useState(MOCK_INCIDENTS);
  const [selectedIncident, setSelectedIncident] = useState<any | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    // Ticker for unacknowledged incidents red timer
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const handleStatusUpdate = (id: string, newStatus: string) => {
    setIncidents(prev => prev.map(inc => inc.id === id ? { ...inc, status: newStatus } : inc));
    if (selectedIncident?.id === id) {
      setSelectedIncident({ ...selectedIncident, status: newStatus });
    }
  };

  const statusColors: Record<string, string> = {
    'Reported': 'bg-status-amber text-status-amber',
    'Acknowledged': 'bg-navy text-white',
    'Responding': 'bg-navy text-white',
    'Escalated': 'bg-status-red text-status-red',
    'Resolved': 'bg-status-green text-status-green',
  };

  return (
    <div className="flex flex-1 w-full relative">
      {/* Left Pane - Live Map */}
      <div className="w-1/2 h-full bg-slate-200 border-r-2 border-navy border-opacity-20 relative hidden lg:block">
        <MapWrapper 
          floorMapUrl="https://placehold.co/1200x800/e2e8f0/0f172a?text=VENUE+COMMAND+OVERVIEW" 
          onLocationSelect={() => {}}
        />
        <div className="absolute top-4 left-4 z-20 bg-white border-2 border-navy p-2 flex gap-4 font-black uppercase text-xs tracking-widest shadow-[4px_4px_0px_#0B1F3A]">
          <div className="flex items-center gap-2"><span className="w-3 h-3 bg-status-amber rounded-full animate-pulse" /> Active (Reported)</div>
          <div className="flex items-center gap-2"><span className="w-3 h-3 bg-navy rounded-full" /> In Progress</div>
          <div className="flex items-center gap-2"><span className="w-3 h-3 bg-status-red rounded-full" /> Critical</div>
        </div>
      </div>

      {/* Right Pane - Incident Feed */}
      <div className="flex-1 h-full flex flex-col bg-nearWhite overflow-hidden relative">
        <div className="p-4 bg-white border-b-2 border-navy/20 flex flex-shrink-0 items-center justify-between">
          <h2 className="text-xl font-black text-navy uppercase tracking-tighter">Live Incident Feed</h2>
          <div className="text-xs font-bold uppercase tracking-widest text-status-slate bg-status-slate/10 px-3 py-1">
            {incidents.filter(i => i.status !== 'Resolved').length} Active
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {incidents.map(inc => {
            const isUnack = inc.status === 'Reported';
            const elapsedSeconds = Math.floor((currentTime.getTime() - new Date(inc.created_at).getTime()) / 1000);
            const isEscalatedTimer = isUnack && elapsedSeconds > 60;

            return (
              <div 
                key={inc.id}
                onClick={() => setSelectedIncident(inc)}
                className={`group cursor-pointer bg-white border-2 ${isEscalatedTimer ? 'border-status-red animate-pulse' : 'border-navy/10 hover:border-navy'} p-4 transition-all hover:shadow-[4px_4px_0px_#0B1F3A]`}
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <span className={`w-3 h-3 rounded-full ${statusColors[inc.status]?.split(' ')[0]} ${isUnack ? 'animate-pulse' : ''}`} />
                    <span className="font-black text-lg uppercase tracking-tight text-navy">{inc.category}</span>
                  </div>
                  <div className={`font-mono text-sm font-bold ${isEscalatedTimer ? 'text-status-red bg-status-red/10 px-2 py-1' : 'text-status-slate'}`}>
                    {isEscalatedTimer && <AlertTriangle size={14} className="inline mr-1" />}
                    {elapsedSeconds}s
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2 text-navy font-medium">
                    <MapPin size={16} className="text-status-slate" />
                    {inc.location_details}
                  </div>
                  <div className="flex items-center gap-2 text-navy font-medium">
                    <Clock size={16} className="text-status-slate" />
                    {inc.status}
                  </div>
                </div>

                {inc.description && (
                  <div className="mt-3 text-sm text-status-slate truncate border-t border-dashed border-status-slate/30 pt-2">
                    "{inc.description}"
                  </div>
                )}
              </div>
            );
          })}

          {incidents.length === 0 && (
             <div className="flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-navy/20">
               <ShieldAlert size={48} className="text-status-slate opacity-20 mb-4" />
               <h3 className="text-lg font-black text-status-slate uppercase tracking-widest">Zero Active Incidents</h3>
               <p className="text-sm font-medium text-status-slate mt-2">All sectors nominal. Awaiting transmission.</p>
             </div>
          )}
        </div>
      </div>

      {/* Detail Slide-out */}
      {selectedIncident && (
        <IncidentDetailPanel 
          incident={selectedIncident} 
          onClose={() => setSelectedIncident(null)} 
          onUpdateStatus={handleStatusUpdate}
        />
      )}
    </div>
  );
}
