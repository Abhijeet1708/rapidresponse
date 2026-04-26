"use client";

import { useState, useRef } from 'react';
import QRCode from 'qrcode';
import { Download, QrCode as QrIcon } from 'lucide-react';

export default function QrAdminPage() {
  const [qrUrl, setQrUrl] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generateQRCode = async () => {
    try {
      // In a real scenario, this would be `https://acme.com/report/{propertyId}`
      const targetUrl = `${window.location.origin}/test-property-id/report`;
      if (canvasRef.current) {
        await QRCode.toCanvas(canvasRef.current, targetUrl, {
          width: 300,
          margin: 2,
          color: {
            dark: '#0B1F3A', // Navy
            light: '#F7F9FC' // NearWhite
          }
        });
        setQrUrl(canvasRef.current.toDataURL("image/png"));
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex-1 min-h-full bg-nearWhite overflow-y-auto p-8 relative">
      <div className="max-w-2xl mx-auto space-y-8">
        <header className="border-b-4 border-navy pb-6">
          <h1 className="text-4xl font-black text-navy uppercase tracking-tighter">QR Provisioning</h1>
          <p className="text-sm font-bold text-status-slate uppercase tracking-widest mt-2">Generate Guest Entry Points</p>
        </header>

        <div className="bg-white border-2 border-navy border-opacity-20 p-8 flex flex-col items-center justify-center text-center">
          <div className="w-full flex justify-center mb-8">
            {/* Canvas is used to render but hidden if we have the Image URL to make downloading easier */}
            <canvas ref={canvasRef} className={`border border-navy/10 ${qrUrl ? 'hidden' : 'block'}`} width="300" height="300" />
            {qrUrl && <img src={qrUrl} alt="Property QR Code" className="border-4 border-navy shadow-[8px_8px_0px_#0B1F3A]" />}
          </div>

          <button 
            onClick={generateQRCode}
            className="w-full max-w-xs bg-navy text-white px-6 py-4 font-black uppercase tracking-widest hover:bg-slate-800 transition-colors shadow-[4px_4px_0px_#64748B] flex items-center justify-center gap-3 active:translate-y-1 active:shadow-none"
          >
            <QrIcon size={20} /> Generate QR Code
          </button>

          {qrUrl && (
            <a 
              href={qrUrl} 
              download={`property-qr.png`}
              className="mt-6 flex items-center gap-2 text-sm font-bold uppercase text-navy hover:text-status-amber transition-colors"
            >
              <Download size={16} /> Download PNG Asset
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
