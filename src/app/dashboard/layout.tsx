"use client";

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { ShieldAlert, LogOut, LayoutDashboard, QrCode } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [isAuth, setIsAuth] = useState<boolean | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Check real auth or our mock token
    const mockAuth = localStorage.getItem('mock_auth');
    if (mockAuth === 'true') {
      setIsAuth(true);
      return;
    }

    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        setIsAuth(true);
      } else {
        router.push('/login');
      }
    };

    checkSession();
  }, [router]);

  if (isAuth === null) {
    return <div className="min-h-screen bg-nearWhite flex items-center justify-center text-navy font-bold">Verifying Credentials...</div>;
  }

  return (
    <div className="min-h-screen bg-nearWhite flex flex-col h-screen overflow-hidden">
      {/* Top Nav */}
      <header className="h-16 bg-navy text-white flex items-center justify-between px-6 border-b-4 border-status-amber flex-shrink-0 z-50">
        <div className="flex items-center gap-3">
          <ShieldAlert className="text-status-amber animate-pulse" />
          <span className="font-black text-xl tracking-tighter uppercase">RapidResponse OP-CENTER</span>
        </div>
        <nav className="flex items-center gap-6">
          <Link href="/dashboard" className={`text-sm font-bold uppercase tracking-wider hover:text-status-amber transition-colors ${pathname === '/dashboard' ? 'text-status-amber' : 'text-slate-300'}`}>
            <LayoutDashboard size={18} className="inline mr-2" /> Live Feed
          </Link>
          <Link href="/dashboard/analytics" className={`text-sm font-bold uppercase tracking-wider hover:text-status-amber transition-colors ${pathname === '/dashboard/analytics' ? 'text-status-amber' : 'text-slate-300'}`}>
            Analytics
          </Link>
          <Link href="/admin/qr" className={`text-sm font-bold uppercase tracking-wider hover:text-status-amber transition-colors ${pathname === '/admin/qr' ? 'text-status-amber' : 'text-slate-300'}`}>
            <QrCode size={18} className="inline mr-2" /> QR Codes
          </Link>
          <button onClick={() => {
            localStorage.removeItem('mock_auth');
            supabase.auth.signOut();
            router.push('/login');
          }} className="text-status-red hover:text-red-400 font-bold uppercase text-sm flex items-center gap-2">
            <LogOut size={16} /> Disconnect
          </button>
        </nav>
      </header>
      
      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden">
        {children}
      </main>
    </div>
  );
}
