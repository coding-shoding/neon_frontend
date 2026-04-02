import React from 'react';
import { Mail, Lock, Eye, Bolt, ShieldCheck, Copy, Check } from 'lucide-react';
import { cn } from './lib/utils';

export default function Auth() {
  return (
    <div className="flex-1 overflow-auto scanline-bg flex flex-col items-center justify-center p-6 gap-12">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 w-full max-w-6xl">
        {/* Login Section */}
        <section className="flex flex-col items-center justify-center">
          <div className="w-full max-w-md bg-surface/50 border border-primary/20 p-8 rounded-xl relative overflow-hidden backdrop-blur-sm">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
            <div className="mb-8">
              <h1 className="font-headline text-3xl font-extrabold text-slate-100 mb-2 tracking-tight">
                Access <span className="text-primary neon-glow-primary">NeonDEX</span>
              </h1>
              <p className="text-slate-400 font-sans text-sm">Enter your digital signature to proceed.</p>
            </div>
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="font-label text-xs uppercase tracking-widest text-slate-500 ml-1">Identity / Email</label>
                <div className="relative group">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors w-4 h-4" />
                  <input 
                    type="text" 
                    placeholder="neo_trader_01"
                    className="w-full bg-surface-high/50 border-0 border-b-2 border-outline focus:border-primary focus:ring-0 text-slate-100 pl-10 py-3 transition-all outline-none"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="font-label text-xs uppercase tracking-widest text-slate-500 ml-1">Encryption Key</label>
                <div className="relative group">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors w-4 h-4" />
                  <input 
                    type="password" 
                    placeholder="••••••••"
                    className="w-full bg-surface-high/50 border-0 border-b-2 border-outline focus:border-primary focus:ring-0 text-slate-100 pl-10 py-3 transition-all outline-none"
                  />
                  <Eye className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-secondary cursor-pointer w-4 h-4" />
                </div>
              </div>
              <div className="flex items-center justify-between text-xs font-label uppercase tracking-wider">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-8 h-4 bg-surface-high border border-outline rounded-full peer-checked:bg-secondary/20 peer-checked:border-secondary transition-all relative">
                    <div className="absolute left-1 top-1 w-2 h-2 bg-slate-500 rounded-full transition-all peer-checked:translate-x-4 peer-checked:bg-secondary"></div>
                  </div>
                  <span className="text-slate-500 group-hover:text-slate-100 transition-colors">Persistent Session</span>
                </label>
                <a href="#" className="text-secondary hover:text-secondary/80 neon-glow-secondary transition-all">Recovery Protocol</a>
              </div>
              <button className="w-full py-4 bg-surface border border-primary/50 text-primary font-headline font-black uppercase tracking-widest hover:bg-primary/5 hover:shadow-[0_0_20px_rgba(255,45,120,0.3)] transition-all flex items-center justify-center gap-2">
                Authorize Access
                <Bolt className="w-4 h-4" />
              </button>
            </form>
            <div className="mt-8 pt-6 border-t border-outline/30 text-center">
              <span className="text-slate-500 text-xs font-label uppercase">New Network Participant?</span>
              <a href="#" className="ml-2 text-slate-100 hover:text-primary font-bold text-xs uppercase tracking-wider transition-colors">Initialize Account</a>
            </div>
          </div>
        </section>

        {/* 2FA Section */}
        <section className="flex flex-col items-center justify-center">
          <div className="w-full max-w-md bg-surface/50 border border-secondary/20 p-8 rounded-xl relative overflow-hidden backdrop-blur-sm">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-secondary to-transparent opacity-50"></div>
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-[10px] font-label uppercase tracking-widest mb-4">
                <ShieldCheck className="w-3 h-3" />
                Security Protocol Level 2
              </div>
              <h2 className="font-headline text-2xl font-extrabold text-slate-100 mb-2 tracking-tight">Setup <span className="text-secondary neon-glow-secondary">2FA Auth</span></h2>
              <p className="text-slate-400 font-sans text-sm leading-relaxed">Secure your assets with multi-factor authentication. Scan the code below with Google Authenticator.</p>
            </div>
            <div className="flex flex-col items-center gap-6">
              <div className="relative p-3 bg-white/5 rounded-xl border border-secondary/30 group">
                <div className="absolute inset-0 bg-secondary/5 blur-xl group-hover:bg-secondary/10 transition-all"></div>
                <div className="w-40 h-40 bg-slate-800 flex items-center justify-center text-slate-500 relative z-10">
                  <span className="text-[10px] font-label uppercase">QR Code</span>
                </div>
                <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-secondary"></div>
                <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-secondary"></div>
                <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-secondary"></div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-secondary"></div>
              </div>
              <div className="w-full space-y-4">
                <div className="bg-surface-high/30 border border-outline p-3 rounded flex items-center justify-between">
                  <code className="font-label text-slate-300 text-sm tracking-widest">NEX-7X8Y-92PL-ND01</code>
                  <Copy className="text-slate-500 hover:text-secondary cursor-pointer w-4 h-4" />
                </div>
                <div className="space-y-2">
                  <label className="font-label text-xs uppercase tracking-widest text-slate-400 ml-1">Verification Code</label>
                  <input 
                    type="text" 
                    maxLength={6}
                    placeholder="000000"
                    className="w-full bg-surface border-2 border-outline focus:border-secondary focus:ring-0 text-slate-100 text-center text-2xl tracking-[0.5em] py-3 font-headline font-bold transition-all outline-none"
                  />
                </div>
                <button className="w-full py-4 bg-secondary/10 border border-secondary text-secondary font-headline font-black uppercase tracking-widest hover:bg-secondary hover:text-background hover:shadow-[0_0_20px_rgba(0,255,204,0.4)] transition-all">
                  Activate 2FA
                </button>
              </div>
            </div>
            <button className="mt-6 w-full text-center text-slate-500 font-label text-[10px] uppercase tracking-widest hover:text-slate-100 transition-colors">
              Skip for 24 hours (Not Recommended)
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
