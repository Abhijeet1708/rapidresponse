"use client";

import { useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import { AlertTriangle, Lock } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Check if placeholder is used
    if (process.env.NEXT_PUBLIC_SUPABASE_URL === 'https://placeholder.supabase.co' || !process.env.NEXT_PUBLIC_SUPABASE_URL) {
      setTimeout(() => {
        setMessage('Mock Login Successful. Redirecting...');
        // Set a dummy user in local storage to bypass auth in our mock mode
        localStorage.setItem('mock_auth', 'true');
        setTimeout(() => router.push('/dashboard'), 1000);
      }, 800);
      return;
    }

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/dashboard` },
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage('Magic link sent! Check your email.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-navy flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm bg-nearWhite border-4 border-status-amber p-8 shadow-[8px_8px_0px_#F59E0B]">
        <div className="flex justify-center mb-6 text-navy">
          <AlertTriangle size={64} className="text-status-amber" />
        </div>
        <h1 className="text-3xl font-black text-navy uppercase text-center mb-2 tracking-tighter">Staff Portal</h1>
        <p className="text-sm text-center text-status-slate font-bold uppercase tracking-widest mb-8">Secure Operations</p>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs font-black uppercase text-navy mb-2 tracking-wider">Operational Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full p-4 border-2 border-navy/20 bg-white text-navy font-bold placeholder:font-normal placeholder:text-status-slate focus:border-navy focus:outline-none transition-colors"
              placeholder="operator@venue.com"
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-navy text-white font-black text-lg p-4 uppercase tracking-widest hover:bg-slate-800 transition-colors flex items-center justify-center gap-3 disabled:opacity-50"
          >
            <Lock size={20} />
            {loading ? 'Authenticating...' : 'Send Magic Link'}
          </button>
        </form>

        {message && (
          <div className="mt-6 p-4 bg-navy/5 border-l-4 border-navy text-sm font-bold text-navy">
            {message}
          </div>
        )}
      </div>
    </div>
  );
}
