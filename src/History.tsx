import React from 'react';
import { Search, Filter, Copy, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { cn } from './lib/utils';

const history = [
  { id: 1, date: '2024-05-24', time: '14:22:15 UTC', type: 'Swap', from: '1.45 ETH', to: '5,280.12 USDC', route: 'Uniswap V3', hash: '550e8400-e29b...', status: 'Success' },
  { id: 2, date: '2024-05-24', time: '15:01:04 UTC', type: 'Swap', from: '0.024 WBTC', to: '85.40 LINK', route: 'SushiSwap', hash: 'f47ac10b-58cc...', status: 'Pending' },
  { id: 3, date: '2024-05-24', time: '15:45:22 UTC', type: 'Swap', from: '1,000.00 DAI', to: '6.12 SOL', route: 'Curve Finance', hash: '7b4f3a1e-d2c9...', status: 'Failed' },
  { id: 4, date: '2024-05-23', time: '10:14:59 UTC', type: 'Swap', from: '12.5 AAVE', to: '0.44 ETH', route: 'Uniswap V3', hash: '991e2254-a12b...', status: 'Success' },
];

export default function History() {
  return (
    <div className="max-w-7xl mx-auto px-8 py-8 space-y-8">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
        <div>
          <h1 className="text-4xl font-headline font-extrabold text-slate-100 tracking-tighter mb-2">
            TRANSACTION <span className="text-primary neon-glow-primary">HISTORY</span>
          </h1>
          <p className="text-slate-400 font-label text-sm tracking-wide">LATEST PROTOCOL ACTIVITY ON NEONDEX MAINNET</p>
        </div>
        <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
          <div className="bg-surface p-4 border border-primary/30 rounded-xl min-w-[180px]">
            <p className="text-[10px] font-label text-primary uppercase tracking-widest mb-1">Total Swaps Executed</p>
            <p className="text-2xl font-headline font-bold text-slate-100">1,248</p>
          </div>
          <div className="bg-surface p-4 border border-secondary/30 rounded-xl min-w-[180px]">
            <p className="text-[10px] font-label text-secondary uppercase tracking-widest mb-1">Total Fees Paid</p>
            <p className="text-2xl font-headline font-bold text-slate-100">Ξ 4.29</p>
          </div>
        </div>
      </header>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-grow group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search by Asset, Route or TX Hash..." 
            className="w-full bg-surface border-b-2 border-outline focus:border-primary focus:ring-0 text-sm px-10 py-3 transition-all outline-none"
          />
        </div>
        <div className="flex gap-2">
          <select className="bg-surface border border-outline text-slate-100 text-xs font-label uppercase tracking-widest px-4 py-3 rounded focus:border-secondary focus:ring-0 outline-none">
            <option>Status: All</option>
            <option>Success</option>
            <option>Pending</option>
            <option>Failed</option>
          </select>
          <button className="bg-surface border border-outline text-slate-100 px-4 py-3 rounded hover:border-primary transition-colors">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="bg-surface rounded-xl overflow-hidden border border-outline">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-high border-b border-outline">
              <tr>
                {['Date/Time', 'Type', 'From (Asset/Amt)', 'To (Asset/Amt)', 'Route', 'Transaction Hash', 'Status'].map((h) => (
                  <th key={h} className="px-6 py-4 font-label text-[10px] uppercase tracking-widest text-slate-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline/50">
              {history.map((tx) => (
                <tr key={tx.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-xs text-slate-100">{tx.date}</div>
                    <div className="text-[10px] text-slate-500 font-label">{tx.time}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 rounded bg-secondary/10 text-secondary text-[10px] font-label uppercase">Swap</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-xs font-bold">{tx.from}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-xs font-bold text-secondary">{tx.to}</div>
                  </td>
                  <td className="px-6 py-4 text-xs font-label text-slate-400">{tx.route}</td>
                  <td className="px-6 py-4 font-label text-[10px] text-slate-400">
                    <div className="flex items-center gap-1 group/hash cursor-pointer">
                      <span className="hover:text-primary transition-colors">{tx.hash}</span>
                      <Copy className="w-3 h-3 opacity-0 group-hover/hash:opacity-100 transition-opacity" />
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className={cn(
                      "flex items-center gap-1.5",
                      tx.status === 'Success' ? "text-secondary" : tx.status === 'Pending' ? "text-tertiary" : "text-primary"
                    )}>
                      <div className={cn(
                        "w-1.5 h-1.5 rounded-full shadow-[0_0_4px_currentColor]",
                        tx.status === 'Success' ? "bg-secondary" : tx.status === 'Pending' ? "bg-tertiary animate-pulse" : "bg-primary"
                      )} />
                      <span className="text-[10px] font-label uppercase tracking-widest">{tx.status}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-6 py-4 bg-surface-high border-t border-outline">
          <span className="text-[10px] font-label text-slate-500 uppercase tracking-widest">Showing 1-4 of 1,248 Transactions</span>
          <div className="flex gap-2">
            <button className="w-8 h-8 flex items-center justify-center border border-outline rounded hover:bg-white/5 transition-colors">
              <span className="text-xs">&lt;</span>
            </button>
            <button className="w-8 h-8 flex items-center justify-center border border-primary text-primary rounded bg-primary/5">
              <span className="text-[10px] font-label">1</span>
            </button>
            <button className="w-8 h-8 flex items-center justify-center border border-outline rounded hover:bg-white/5 transition-colors">
              <span className="text-[10px] font-label">2</span>
            </button>
            <button className="w-8 h-8 flex items-center justify-center border border-outline rounded hover:bg-white/5 transition-colors">
              <span className="text-xs">&gt;</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
