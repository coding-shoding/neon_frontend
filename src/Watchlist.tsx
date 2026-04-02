import React from 'react';
import { List, Filter, Trash2, History, AlertTriangle, Bell, TrendingUp, TrendingDown, BarChart3 } from 'lucide-react';
import { cn } from './lib/utils';

const watchlist = [
  { id: 1, symbol: 'NDX', name: 'NeonDEX', price: '$12.45', change: '+8.42%', trigger: 'Above $13.50', positive: true },
  { id: 2, symbol: 'BTC', name: 'Bitcoin', price: '$64,231.10', change: '-1.25%', trigger: 'None', positive: false },
  { id: 3, symbol: 'ETH', name: 'Ethereum', price: '$3,412.80', change: '+2.11%', trigger: 'Below $3,200', positive: true },
];

const alertHistory = [
  { id: 1, message: 'SOL reached $145.00 (Above Trigger)', time: 'Today, 14:22:05', status: 'Executed', type: 'primary' },
  { id: 2, message: 'ETH reached $3,500.00 (Above Trigger)', time: 'Yesterday, 09:15:32', status: 'Resolved', type: 'secondary' },
];

export default function Watchlist() {
  return (
    <div className="max-w-7xl mx-auto px-8 py-8 space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="font-headline text-4xl font-extrabold tracking-tighter text-slate-100">
            Surveillance <span className="text-secondary neon-glow-secondary">Terminal</span>
          </h1>
          <p className="font-sans text-slate-400 mt-2">Monitoring 12 active digital assets across 4 networks.</p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <section className="bg-surface border border-primary/30 p-6 rounded-xl shadow-[inset_0_0_12px_rgba(255,45,120,0.05)]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-headline font-bold text-xl flex items-center gap-2">
                <List className="text-secondary w-5 h-5" />
                Your Watchlist
              </h2>
              <button className="p-1.5 rounded bg-surface-high text-slate-400 hover:text-secondary transition-colors">
                <Filter className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline font-label text-[11px] uppercase tracking-widest text-slate-500">
                    <th className="pb-4 font-medium">Asset</th>
                    <th className="pb-4 font-medium">Price</th>
                    <th className="pb-4 font-medium">24h Change</th>
                    <th className="pb-4 font-medium">Alert Trigger</th>
                    <th className="pb-4 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="font-sans">
                  {watchlist.map((item) => (
                    <tr key={item.id} className="group hover:bg-white/5 transition-colors">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-surface-high rounded flex items-center justify-center text-primary font-bold text-xs border border-outline">
                            {item.symbol}
                          </div>
                          <div>
                            <div className="font-bold">{item.name}</div>
                            <div className="text-[10px] text-slate-500 font-label">{item.symbol} / USDT</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4">
                        <div className="font-headline font-bold text-secondary">{item.price}</div>
                      </td>
                      <td className="py-4">
                        <div className={cn("flex items-center gap-1 text-sm", item.positive ? "text-secondary" : "text-primary")}>
                          {item.positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {item.change}
                        </div>
                      </td>
                      <td className="py-4">
                        <span className={cn(
                          "px-2 py-1 border text-[10px] font-label uppercase rounded",
                          item.trigger === 'None' ? "bg-surface-high border-outline text-slate-500" : "bg-primary/10 border-primary/20 text-primary"
                        )}>
                          {item.trigger}
                        </span>
                      </td>
                      <td className="py-4 text-right">
                        <button className="text-slate-500 hover:text-primary transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="bg-surface border border-outline p-6 rounded-lg">
            <h2 className="font-headline font-bold text-lg mb-4 flex items-center gap-2">
              <History className="text-slate-400 w-5 h-5" />
              Triggered Alerts History
            </h2>
            <div className="space-y-3">
              {alertHistory.map((alert) => (
                <div key={alert.id} className={cn(
                  "flex items-center justify-between p-3 bg-background border-l-2",
                  alert.type === 'primary' ? "border-primary" : "border-secondary"
                )}>
                  <div className="flex items-center gap-4">
                    <Bell className={cn("w-5 h-5", alert.type === 'primary' ? "text-primary" : "text-secondary")} />
                    <div>
                      <p className="text-sm font-bold">{alert.message}</p>
                      <p className="text-[10px] font-label text-slate-500 uppercase">{alert.time}</p>
                    </div>
                  </div>
                  <span className={cn(
                    "text-[10px] font-label px-2 py-0.5 uppercase rounded",
                    alert.type === 'primary' ? "bg-primary/20 text-primary" : "bg-secondary/20 text-secondary"
                  )}>
                    {alert.status}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-6">
          <section className="bg-surface border border-primary/30 p-6 rounded-xl">
            <h2 className="font-headline font-bold text-xl mb-6 flex items-center gap-2 text-primary neon-glow-primary">
              <AlertTriangle className="w-5 h-5" />
              Add New Alert
            </h2>
            <form className="space-y-4">
              <div className="space-y-1">
                <label className="font-label text-xs uppercase tracking-widest text-slate-500">Select Token</label>
                <select className="w-full bg-surface-high border border-outline focus:border-primary focus:ring-0 text-sm py-2.5 rounded outline-none px-2">
                  <option>NeonDEX (NDX)</option>
                  <option>Bitcoin (BTC)</option>
                  <option>Ethereum (ETH)</option>
                  <option>Solana (SOL)</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="font-label text-xs uppercase tracking-widest text-slate-500">Condition</label>
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" className="py-2 text-xs font-label uppercase border border-primary bg-primary/10 text-primary">Price Above</button>
                  <button type="button" className="py-2 text-xs font-label uppercase border border-outline text-slate-500 hover:border-secondary transition-colors">Price Below</button>
                </div>
              </div>
              <div className="space-y-1">
                <label className="font-label text-xs uppercase tracking-widest text-slate-500">Target Value (USD)</label>
                <input type="number" className="w-full bg-surface-high border border-outline focus:border-primary focus:ring-0 text-sm py-2.5 rounded outline-none px-3" placeholder="0.00" />
              </div>
              <button className="w-full mt-4 py-3 bg-primary text-background font-headline font-bold uppercase tracking-widest text-sm hover:shadow-[0_0_16px_rgba(255,45,120,0.4)] transition-all">
                Initialize Protocol
              </button>
            </form>
          </section>

          <section className="bg-surface p-6 rounded-lg border border-outline overflow-hidden relative">
            <div className="absolute inset-0 scanline-bg pointer-events-none opacity-20"></div>
            <h2 className="font-headline font-bold text-lg mb-6 flex items-center gap-2 relative">
              <BarChart3 className="text-tertiary w-5 h-5" />
              Market Sentiment
            </h2>
            <div className="space-y-6 relative">
              <div className="flex items-center justify-between mb-4">
                <div className="space-y-1">
                  <p className="font-label text-[10px] uppercase text-slate-500">Overall Pulse</p>
                  <p className="font-headline font-black text-2xl text-secondary neon-glow-secondary">Greedy</p>
                </div>
                <div className="w-16 h-16 rounded-full border-4 border-secondary/30 flex items-center justify-center relative">
                  <div className="absolute inset-0 border-t-4 border-secondary rounded-full transform rotate-45"></div>
                  <span className="font-headline font-bold text-secondary">74</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="group cursor-pointer">
                  <p className="text-[10px] font-label text-secondary uppercase mb-1">Breaking News</p>
                  <h3 className="text-sm font-bold leading-tight group-hover:text-primary transition-colors">Institutional inflow for ETH spikes 12% in Tokyo session.</h3>
                  <p className="text-[10px] text-slate-500 mt-1">2m ago • Bloomberg</p>
                </div>
              </div>
              <button className="w-full text-center font-label text-[10px] uppercase tracking-widest text-slate-500 hover:text-secondary transition-colors">
                View Full Signal Deck
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
