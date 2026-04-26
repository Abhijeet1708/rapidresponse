"use client";

import { Download, BarChart, TrendingUp, AlertTriangle, ShieldCheck } from 'lucide-react';
import jsPDF from 'jspdf';

// MOCK DATA for analytics
const COMPLIANCE_LOGS = [
  { id: 'INC-9012', desc: 'Medical - Pool Deck', responseTime: 85, resolvedBy: 'Jane Doe', date: '2026-04-22 14:15' },
  { id: 'INC-8441', desc: 'Fire - Kitchen 2', responseTime: 45, resolvedBy: 'System Auto', date: '2026-04-22 11:20' },
  { id: 'INC-7128', desc: 'Security - Lobby', responseTime: 120, resolvedBy: 'Mike Smith', date: '2026-04-21 21:05' },
];

export default function AnalyticsPage() {
  
  const generatePDF = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(11, 31, 58); // Navy
    doc.text('RAPIDRESPONSE COMPLIANCE REPORT', 20, 20);
    
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 116, 139);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 20, 30);
    
    // Line separator
    doc.setDrawColor(11, 31, 58);
    doc.setLineWidth(1);
    doc.line(20, 35, 190, 35);
    
    // Logs
    let yPos = 50;
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(11, 31, 58);
    doc.text('ID', 20, yPos);
    doc.text('Category & Location', 50, yPos);
    doc.text('Resp Time(s)', 130, yPos);
    doc.text('Date', 160, yPos);
    
    yPos += 10;
    doc.setFont('helvetica', 'normal');
    COMPLIANCE_LOGS.forEach(log => {
      doc.text(log.id, 20, yPos);
      doc.text(log.desc, 50, yPos);
      doc.text(log.responseTime.toString(), 130, yPos);
      doc.text(log.date.split(' ')[0], 160, yPos);
      yPos += 10;
    });

    doc.save('rapidresponse-compliance-audit.pdf');
  };

  return (
    <div className="flex-1 min-h-full bg-nearWhite overflow-y-auto p-8 relative">
      <div className="max-w-5xl mx-auto space-y-8 pb-32">
        <header className="flex items-end justify-between border-b-4 border-navy pb-6">
          <div>
            <h1 className="text-4xl font-black text-navy uppercase tracking-tighter">Command Overview</h1>
            <p className="text-sm font-bold text-status-slate uppercase tracking-widest mt-2">Metrics & Compliance</p>
          </div>
          <button 
            onClick={generatePDF}
            className="flex items-center gap-2 bg-navy text-white px-6 py-3 font-black uppercase text-sm tracking-widest hover:bg-slate-800 transition-colors shadow-[4px_4px_0px_#64748B] active:translate-y-1 active:shadow-none"
          >
            <Download size={18} /> Export Compliance Log (PDF)
          </button>
        </header>

        {/* Top KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border-2 border-navy border-opacity-20 p-6 flex flex-col">
            <span className="text-xs font-black uppercase text-status-slate tracking-widest mb-4 flex items-center gap-2">
              <TrendingUp size={16} /> Avg Response Time
            </span>
            <span className="text-5xl font-black text-navy tracking-tighter mt-auto">42<span className="text-2xl text-status-slate">sec</span></span>
          </div>
          <div className="bg-white border-2 border-navy border-opacity-20 p-6 flex flex-col">
            <span className="text-xs font-black uppercase text-status-slate tracking-widest mb-4 flex items-center gap-2">
              <AlertTriangle size={16} /> Total Incidents (30d)
            </span>
            <span className="text-5xl font-black text-navy tracking-tighter mt-auto">128</span>
          </div>
          <div className="bg-white border-2 border-status-green border-opacity-50 p-6 flex flex-col">
            <span className="text-xs font-black uppercase text-status-slate tracking-widest mb-4 flex items-center gap-2">
              <ShieldCheck size={16} /> Resolution Rate
            </span>
            <span className="text-5xl font-black text-status-green tracking-tighter mt-auto">98.4<span className="text-2xl opacity-50">%</span></span>
          </div>
        </div>

        {/* Detailed Graph / Distribution (Mocked visually) */}
        <div className="bg-white border-2 border-navy border-opacity-20 p-6">
          <span className="text-xs font-black uppercase text-status-slate tracking-widest mb-6 flex items-center gap-2">
            <BarChart size={16} /> Incident Volume by Category
          </span>
          <div className="space-y-4">
            {[
              { label: 'Medical', pct: 45, color: 'bg-status-red' },
              { label: 'Security Threat', pct: 25, color: 'bg-navy' },
              { label: 'Fire', pct: 15, color: 'bg-status-amber' },
              { label: 'Other', pct: 15, color: 'bg-status-slate' },
            ].map(stat => (
              <div key={stat.label} className="flex items-center gap-4">
                <div className="w-32 text-xs font-bold text-navy uppercase text-right tracking-widest">{stat.label}</div>
                <div className="flex-1 h-3 bg-slate-100 relative">
                  <div className={`absolute top-0 left-0 h-full ${stat.color}`} style={{ width: `${stat.pct}%` }} />
                </div>
                <div className="w-12 text-xs font-mono font-bold text-status-slate text-right">{stat.pct}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
