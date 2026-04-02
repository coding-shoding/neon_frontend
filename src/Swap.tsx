import React from 'react';
import { 
  Settings, 
  ArrowDownUp, 
  Info, 
  Zap, 
  Droplets, 
  TrendingUp,
  ChevronDown
} from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { cn } from './lib/utils';

const chartData = [
  { time: '00:00', price: 3400 },
  { time: '04:00', price: 3450 },
  { time: '08:00', price: 3380 },
  { time: '12:00', price: 3520 },
  { time: '16:00', price: 3480 },
  { time: '20:00', price: 3600 },
  { time: '23:59', price: 3500 },
];

export default function Swap() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Swap Section */}
      <div className="lg:col-span-7 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="font-headline text-3xl font-extrabold text-slate-100 tracking-tight neon-glow-primary">
            Instant Swap
          </h1>
          <div className="flex gap-2 bg-surface p-1 rounded-lg border border-outline/30">
            <button className="px-4 py-1 text-xs font-label uppercase tracking-widest bg-primary text-background rounded font-bold">
              Market
            </button>
            <button className="px-4 py-1 text-xs font-label uppercase tracking-widest text-slate-400 hover:text-slate-100">
              Limit
            </button>
          </div>
        </div>

        {/* Swap Interface */}
        <div className="bg-surface border border-outline/20 rounded-xl p-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <button className="text-slate-400 hover:text-primary transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>

          {/* Sell Section */}
          <div className="bg-surface-high rounded-lg p-5 border border-outline/30 focus-within:border-primary/50 transition-all">
            <div className="flex justify-between text-xs font-label text-slate-400 uppercase tracking-widest mb-3">
              <span>You Sell</span>
              <span>Balance: 1.24 ETH</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <input 
                type="number" 
                defaultValue="1"
                className="bg-transparent border-none focus:ring-0 text-3xl font-headline font-bold text-slate-100 w-full outline-none"
              />
              <button className="flex items-center gap-2 bg-background border border-outline px-4 py-2 rounded-full hover:border-secondary transition-all">
                <div className="w-5 h-5 rounded-full bg-slate-700 flex items-center justify-center text-[10px] font-bold">ETH</div>
                <span className="font-bold font-headline">ETH</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Flip Button */}
          <div className="flex justify-center -my-3 relative z-10">
            <button className="w-10 h-10 bg-surface-high border border-primary/40 rounded-lg flex items-center justify-center text-primary hover:rotate-180 transition-transform duration-300 shadow-[0_0_15px_rgba(255,45,120,0.3)]">
              <ArrowDownUp className="w-5 h-5" />
            </button>
          </div>

          {/* Buy Section */}
          <div className="bg-surface-high rounded-lg p-5 border border-outline/30 focus-within:border-secondary/50 transition-all">
            <div className="flex justify-between text-xs font-label text-slate-400 uppercase tracking-widest mb-3">
              <span>You Buy</span>
              <span>Balance: 450.00 USDC</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <div className="text-3xl font-headline font-bold text-slate-100">3,500.00</div>
              <button className="flex items-center gap-2 bg-background border border-outline px-4 py-2 rounded-full hover:border-secondary transition-all">
                <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center text-[8px] font-bold">USDC</div>
                <span className="font-bold font-headline">USDC</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Swap Meta Info */}
          <div className="mt-6 space-y-3 px-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400 font-label">Price Impact</span>
              <span className="text-secondary font-bold font-label">&lt; 0.01%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400 font-label">Max Slippage</span>
              <div className="flex items-center gap-2">
                <span className="text-slate-100 font-bold font-label">0.5%</span>
                <button className="text-primary text-[10px] uppercase font-bold border border-primary/30 px-2 rounded">Auto</button>
              </div>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400 font-label">Network Fee</span>
              <span className="text-tertiary font-bold font-label">~$4.20</span>
            </div>
          </div>

          {/* Confirm Button */}
          <button className="w-full mt-8 py-4 bg-primary text-background font-headline font-extrabold text-lg uppercase tracking-widest rounded-xl hover:shadow-[0_0_20px_rgba(255,45,120,0.6)] transition-all duration-150 active:scale-95">
            Confirm Swap
          </button>
        </div>

        {/* Compare Routes */}
        <div className="space-y-4">
          <h2 className="font-headline text-lg font-bold text-slate-400 flex items-center gap-2">
            <Zap className="text-secondary w-5 h-5" />
            Compare Routes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-surface border-2 border-primary/50 p-4 rounded-xl relative shadow-[0_0_15px_rgba(255,45,120,0.1)]">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-background text-[10px] font-bold px-3 py-0.5 rounded-full uppercase tracking-tighter">Best Return</div>
              <div className="flex items-center gap-2 mb-3">
                <Zap className="text-primary w-4 h-4" />
                <span className="font-headline font-bold text-sm">Uniswap</span>
              </div>
              <div className="text-xl font-headline font-extrabold text-slate-100">3,500 <span className="text-xs font-normal text-slate-400">USDC</span></div>
              <div className="text-[10px] text-secondary font-label mt-1">Gas optimized</div>
            </div>
            <div className="bg-surface border border-outline/30 p-4 rounded-xl hover:border-secondary transition-all">
              <div className="flex items-center gap-2 mb-3">
                <Droplets className="text-secondary w-4 h-4" />
                <span className="font-headline font-bold text-sm">SushiSwap</span>
              </div>
              <div className="text-xl font-headline font-extrabold text-slate-100">3,495 <span className="text-xs font-normal text-slate-400">USDC</span></div>
              <div className="text-[10px] text-slate-400 font-label mt-1">-0.14% vs Best</div>
            </div>
            <div className="bg-surface border border-outline/30 p-4 rounded-xl hover:border-secondary transition-all">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="text-tertiary w-4 h-4" />
                <span className="font-headline font-bold text-sm">Curve</span>
              </div>
              <div className="text-xl font-headline font-extrabold text-slate-100">3,498 <span className="text-xs font-normal text-slate-400">USDC</span></div>
              <div className="text-[10px] text-slate-400 font-label mt-1">-0.05% vs Best</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-surface border border-outline/20 rounded-xl p-6 shadow-xl h-full flex flex-col">
          <div className="flex justify-between items-start mb-8">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-slate-700 border-2 border-surface flex items-center justify-center text-[10px] font-bold">ETH</div>
                  <div className="w-8 h-8 rounded-full bg-blue-600 border-2 border-surface flex items-center justify-center text-[8px] font-bold">USDC</div>
                </div>
                <h3 className="font-headline font-bold text-xl">ETH / USDC</h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-headline font-black">3,500.42</span>
                <span className="text-secondary font-label font-bold text-sm">+2.4%</span>
              </div>
            </div>
            <div className="flex gap-1">
              {['1H', '1D', '1W'].map((t) => (
                <button key={t} className={cn(
                  "w-8 h-8 rounded text-[10px] font-bold transition-all",
                  t === '1D' ? "bg-primary text-background" : "bg-surface-high text-slate-400 hover:text-slate-100"
                )}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="100%">
                    <stop offset="5%" stopColor="#ff2d78" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ff2d78" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e1e30', border: '1px solid #302840', borderRadius: '8px' }}
                  itemStyle={{ color: '#ff2d78' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="price" 
                  stroke="#ff2d78" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorPrice)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-8 space-y-4">
            <h4 className="font-label text-xs uppercase tracking-widest text-slate-400 border-b border-outline/30 pb-2">Market Sentiment</h4>
            <div className="flex items-center gap-4">
              <div className="flex-1 h-2 bg-surface-high rounded-full overflow-hidden flex">
                <div className="w-[65%] bg-secondary h-full"></div>
                <div className="flex-1 bg-primary h-full"></div>
              </div>
            </div>
            <div className="flex justify-between text-[10px] font-label">
              <span className="text-secondary font-bold">65% BUYING</span>
              <span className="text-primary font-bold">35% SELLING</span>
            </div>
          </div>
        </div>

        <div className="bg-surface border border-outline/20 rounded-xl p-5">
          <div className="flex justify-between items-center mb-4">
            <span className="font-label text-xs uppercase tracking-widest text-slate-400">Asset Stats</span>
            <Info className="text-secondary w-4 h-4" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-[10px] font-label text-slate-400 uppercase">Market Cap</div>
              <div className="font-headline font-bold">$24.2B</div>
            </div>
            <div>
              <div className="text-[10px] font-label text-slate-400 uppercase">TVL</div>
              <div className="font-headline font-bold">$1.8B</div>
            </div>
            <div>
              <div className="text-[10px] font-label text-slate-400 uppercase">Circulating</div>
              <div className="font-headline font-bold">120M ETH</div>
            </div>
            <div>
              <div className="text-[10px] font-label text-slate-400 uppercase">Holder Count</div>
              <div className="font-headline font-bold">4.2M</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
