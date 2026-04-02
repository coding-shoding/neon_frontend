import React from 'react';
import { 
  LayoutGrid, 
  ArrowLeftRight, 
  PieChart, 
  History as HistoryIcon, 
  Bell, 
  Settings, 
  HelpCircle, 
  Search, 
  Wallet, 
  BellRing,
  Zap
} from 'lucide-react';
import { cn } from './lib/utils';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Layout({ children, activeTab, setActiveTab }: LayoutProps) {
  const navItems = [
    { id: 'swap', label: 'Swap', icon: ArrowLeftRight },
    { id: 'market', label: 'Market', icon: LayoutGrid },
    { id: 'portfolio', label: 'Portfolio', icon: PieChart },
    { id: 'history', label: 'History', icon: HistoryIcon },
  ];

  return (
    <div className="min-h-screen bg-background text-slate-200 font-sans selection:bg-primary/30">
      {/* TopNavBar */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-background/80 backdrop-blur-md border-b border-primary/30 shadow-[0_0_15px_rgba(10,10,18,0.5)]">
        <div className="flex items-center gap-8">
          <div className="text-2xl font-black text-primary drop-shadow-[0_0_8px_rgba(255,45,120,0.8)] font-headline">
            NeonDEX
          </div>
          <nav className="hidden md:flex gap-6 font-headline font-bold tracking-tight">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "transition-all hover:drop-shadow-[0_0_5px_rgba(255,45,120,0.5)]",
                  activeTab === item.id 
                    ? "text-primary border-b-2 border-primary pb-1 shadow-[0_4px_10px_-2px_rgba(255,45,120,0.5)]" 
                    : "text-slate-400 hover:text-secondary"
                )}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center bg-surface-high px-3 py-1.5 rounded-lg border border-outline/30">
            <Search className="text-slate-400 w-4 h-4 mr-2" />
            <input 
              type="text" 
              placeholder="Search assets..." 
              className="bg-transparent border-none focus:ring-0 text-sm text-on-surface w-48 outline-none"
            />
          </div>
          <div className="flex gap-2">
            <button className="p-2 text-slate-400 hover:text-primary transition-all">
              <BellRing className="w-5 h-5" />
            </button>
            <button className="p-2 text-slate-400 hover:text-primary transition-all">
              <Wallet className="w-5 h-5" />
            </button>
          </div>
          <button className="bg-primary/10 border border-primary text-primary px-5 py-1.5 rounded font-headline font-bold hover:bg-primary hover:text-background transition-all duration-150 active:scale-95 shadow-[0_0_10px_rgba(255,45,120,0.3)]">
            Connect Wallet
          </button>
        </div>
      </header>

      {/* SideNavBar */}
      <aside className="fixed left-0 top-16 bottom-0 w-64 bg-background border-r border-secondary/20 flex flex-col pt-4 z-40 hidden lg:flex">
        <div className="px-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center border border-secondary/30">
              <Zap className="text-secondary w-4 h-4 fill-secondary" />
            </div>
            <div>
              <div className="font-headline font-bold text-xs">Live Feed</div>
              <div className="font-label text-[10px] text-secondary tracking-widest uppercase">Socket.IO Connected</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          <div className="px-4 py-2">
            <button 
              onClick={() => setActiveTab('watchlist')}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 font-label text-sm uppercase tracking-wider transition-all duration-300 rounded-lg",
                activeTab === 'watchlist' 
                  ? "bg-secondary/10 text-secondary border-r-4 border-secondary" 
                  : "text-slate-500 hover:bg-white/5"
              )}
            >
              <Search className="w-4 h-4" />
              Watchlist
            </button>
          </div>
          <div className="px-4 py-2">
            <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-white/5 font-label text-sm uppercase tracking-wider transition-all duration-300 rounded-lg">
              <Bell className="w-4 h-4" />
              Alerts
            </button>
          </div>
          <div className="mt-8 px-6">
            <button className="w-full py-2 border border-secondary/30 text-secondary font-label text-xs uppercase tracking-widest hover:bg-secondary/5 transition-all rounded">
              Add Asset
            </button>
          </div>
        </nav>

        <div className="mt-auto pb-16">
          <button className="w-full flex items-center gap-3 px-8 py-3 text-slate-500 hover:text-secondary transition-all font-label text-xs uppercase tracking-widest">
            <Settings className="w-4 h-4" />
            Settings
          </button>
          <button className="w-full flex items-center gap-3 px-8 py-3 text-slate-500 hover:text-secondary transition-all font-label text-xs uppercase tracking-widest">
            <HelpCircle className="w-4 h-4" />
            Support
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:pl-64 pt-16 pb-12 min-h-screen scanline-bg">
        {children}
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 w-full z-40 flex justify-between items-center px-8 py-2 h-10 bg-background border-t border-tertiary/20">
        <div className="flex items-center gap-6">
          <div className="text-tertiary font-bold font-label text-[10px]">NeonDEX</div>
          <div className="text-slate-600 font-label text-[10px]">
            © 2024 NeonDEX Simulator. System Status: <span className="text-secondary">Operational.</span>
          </div>
        </div>
        <div className="flex gap-4">
          {['Documentation', 'API', 'Terms', 'Privacy'].map((item) => (
            <a key={item} href="#" className="text-slate-600 hover:text-tertiary transition-opacity font-label text-[10px]">
              {item}
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
}
