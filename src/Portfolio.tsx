import React from 'react';
import { TrendingUp, PieChart as PieIcon, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';

const performanceData = [
  { day: 'May 01', value: 100000 },
  { day: 'May 05', value: 105000 },
  { day: 'May 10', value: 102000 },
  { day: 'May 15', value: 115000 },
  { day: 'May 20', value: 110000 },
  { day: 'May 25', value: 125000 },
  { day: 'May 30', value: 125432 },
];

const allocationData = [
  { name: 'ETH', value: 42.5, color: '#ff2d78' },
  { name: 'WBTC', value: 31.2, color: '#00ffcc' },
  { name: 'USDC', value: 15.8, color: '#ffe04a' },
  { name: 'LINK', value: 6.5, color: '#3b82f6' },
  { name: 'MATIC', value: 4.0, color: '#a855f7' },
];

const holdings = [
  { asset: 'ETH', name: 'Ethereum', balance: '18.42 ETH', price: '$2,845.12', value: '$52,407.01', change: '+2.4%', pnl: '+$4,210.00', positive: true },
  { asset: 'WBTC', name: 'Wrapped Bitcoin', balance: '0.65 WBTC', price: '$64,210.00', value: '$41,736.50', change: '+1.8%', pnl: '+$12,450.00', positive: true },
  { asset: 'USDC', name: 'USD Coin', balance: '19,820.00 USDC', price: '$1.00', value: '$19,820.00', change: '0.0%', pnl: '$0.00', positive: null },
  { asset: 'LINK', name: 'Chainlink', balance: '450.00 LINK', price: '$18.25', value: '$8,212.50', change: '-0.8%', pnl: '-$120.40', positive: false },
  { asset: 'MATIC', name: 'Polygon', balance: '4,500.00 MATIC', price: '$0.72', value: '$3,256.09', change: '+5.1%', pnl: '+$480.20', positive: true },
];

export default function Portfolio() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Total Balance */}
        <section className="lg:col-span-8 bg-surface-high/30 neon-border-primary p-8 rounded-xl flex flex-col justify-between min-h-[240px] relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] -mr-32 -mt-32"></div>
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-slate-400 font-label text-xs uppercase tracking-widest">Total Portfolio Balance</span>
              <div className="w-4 h-4 rounded-full bg-primary/20 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
              </div>
            </div>
            <h1 className="text-4xl lg:text-6xl font-headline font-extrabold neon-glow-primary tracking-tighter mb-4">
              $125,432.10
            </h1>
            <div className="flex items-center gap-2">
              <div className="flex items-center bg-secondary/10 text-secondary px-2 py-1 rounded text-sm font-bold border border-secondary/20">
                <TrendingUp className="w-4 h-4 mr-1" />
                +5.2%
              </div>
              <span className="text-slate-400 font-label text-[10px] uppercase">+$6,521.80 last 24h</span>
            </div>
          </div>
          <div className="flex gap-4 mt-8">
            <button className="bg-primary px-6 py-2.5 rounded-lg font-headline font-bold text-sm shadow-[0_0_16px_rgba(255,45,120,0.4)] hover:scale-105 transition-transform text-background">
              Deposit
            </button>
            <button className="border border-outline bg-surface-high px-6 py-2.5 rounded-lg font-headline font-bold text-sm hover:bg-outline transition-colors">
              Withdraw
            </button>
          </div>
        </section>

        {/* Asset Allocation */}
        <section className="lg:col-span-4 bg-surface border border-outline p-6 rounded-xl">
          <h3 className="text-sm font-headline font-bold mb-6 flex items-center justify-between">
            Asset Allocation
            <PieIcon className="text-slate-400 w-4 h-4" />
          </h3>
          <div className="h-40 relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={allocationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {allocationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute text-center">
              <div className="text-2xl font-bold font-headline">5</div>
              <div className="text-[10px] text-slate-400 uppercase font-label">Assets</div>
            </div>
          </div>
          <div className="mt-6 space-y-2">
            {allocationData.slice(0, 3).map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div> 
                  {item.name}
                </div>
                <span className="font-label font-bold">{item.value}%</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Performance Index */}
      <section className="bg-surface border border-outline p-6 rounded-xl overflow-hidden">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-lg font-headline font-bold mb-1">Performance Index</h3>
            <p className="text-xs text-slate-400 font-label uppercase tracking-widest">Growth over last 30 days</p>
          </div>
          <div className="flex bg-surface-high rounded-lg p-1 border border-outline">
            {['1M', '3M', '1Y', 'ALL'].map((t) => (
              <button key={t} className={`px-3 py-1 text-[10px] font-label uppercase rounded-md transition-all ${t === '1M' ? 'bg-primary/20 text-primary' : 'text-slate-400 hover:text-white'}`}>
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="perfGradient" x1="0" y1="0" x2="0" y2="100%">
                  <stop offset="5%" stopColor="#ff2d78" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#ff2d78" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#ff2d78" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#perfGradient)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-between mt-4 text-[10px] font-label text-slate-400 uppercase tracking-widest">
          <span>May 01</span>
          <span>May 10</span>
          <span>May 20</span>
          <span>May 30</span>
        </div>
      </section>

      {/* Holdings Table */}
      <section className="bg-surface border border-outline rounded-xl overflow-hidden">
        <div className="p-6 border-b border-outline flex items-center justify-between bg-surface-high/50">
          <h3 className="font-headline font-bold uppercase tracking-widest text-sm">Active Holdings</h3>
          <button className="text-secondary font-label text-[11px] uppercase flex items-center gap-1 hover:underline">
            View All <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-background text-[10px] font-label text-slate-400 uppercase tracking-widest">
              <tr>
                <th className="px-6 py-4">Asset</th>
                <th className="px-6 py-4">Balance</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Value</th>
                <th className="px-6 py-4">24h Change</th>
                <th className="px-6 py-4">P&L</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {holdings.map((h) => (
                <tr key={h.asset} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-surface-high flex items-center justify-center font-bold text-[10px]">
                        {h.asset}
                      </div>
                      <div>
                        <div className="font-bold font-headline text-sm">{h.asset}</div>
                        <div className="text-[10px] text-slate-400">{h.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-label text-sm">{h.balance}</td>
                  <td className="px-6 py-4 font-label text-sm">{h.price}</td>
                  <td className="px-6 py-4 font-bold font-headline text-sm">{h.value}</td>
                  <td className={`px-6 py-4 text-sm font-bold ${h.positive === true ? 'text-secondary' : h.positive === false ? 'text-primary' : 'text-slate-400'}`}>
                    {h.change}
                  </td>
                  <td className={`px-6 py-4 text-sm font-bold ${h.positive === true ? 'text-secondary' : h.positive === false ? 'text-primary' : 'text-slate-400'}`}>
                    {h.pnl}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
