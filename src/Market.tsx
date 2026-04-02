import React from 'react';
import { TrendingUp, TrendingDown, Activity, BarChart3, Globe, Zap } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { cn } from './lib/utils';

const marketStats = [
  { label: 'Global Market Cap', value: '$2.48T', change: '+1.4%', color: 'secondary' },
  { label: '24h Trading Vol', value: '$94.2B', change: '-4.2%', color: 'primary' },
  { label: 'BTC Dominance', value: '52.4%', change: 'Stable', color: 'slate' },
  { label: 'Fear & Greed Index', value: '74', change: 'Greed', color: 'tertiary' },
];

const assets = [
  { id: 1, name: 'Bitcoin', symbol: 'BTC', price: '$64,231.50', change: '+2.45%', volume: '$32.1B', cap: '$1.26T', positive: true },
  { id: 2, name: 'Ethereum', symbol: 'ETH', price: '$3,450.12', change: '-0.82%', volume: '$18.4B', cap: '$414.2B', positive: false },
  { id: 3, name: 'Solana', symbol: 'SOL', price: '$142.88', change: '+8.12%', volume: '$5.2B', cap: '$63.5B', positive: true },
  { id: 4, name: 'Avalanche', symbol: 'AVAX', price: '$38.15', change: '-2.11%', volume: '$1.1B', cap: '$14.4B', positive: false },
  { id: 5, name: 'Polkadot', symbol: 'DOT', price: '$7.42', change: '+1.05%', volume: '$240M', cap: '$10.6B', positive: true },
  { id: 6, name: 'Chainlink', symbol: 'LINK', price: '$18.25', change: '+3.44%', volume: '$612M', cap: '$10.7B', positive: true },
  { id: 7, name: 'Polygon', symbol: 'MATIC', price: '$0.724', change: '-5.20%', volume: '$380M', cap: '$6.7B', positive: false },
];

const MiniChart = ({ positive }: { positive: boolean }) => {
  const data = Array.from({ length: 10 }, (_, i) => ({
    val: positive ? 10 + Math.random() * 20 + i * 2 : 30 - Math.random() * 20 - i * 2
  }));
  return (
    <div className="w-24 h-8">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <Area 
            type="monotone" 
            dataKey="val" 
            stroke={positive ? '#00ffcc' : '#ff2d78'} 
            fill={positive ? '#00ffcc22' : '#ff2d7822'} 
            strokeWidth={2} 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default function Market() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-10">
      <section>
        <h1 className="font-headline text-3xl font-extrabold mb-6 tracking-tighter text-slate-100">
          Market <span className="text-secondary neon-glow-secondary">Pulse</span>
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {marketStats.map((stat) => (
            <div key={stat.label} className="bg-surface-high border border-outline/30 p-5 rounded-xl flex flex-col justify-between hover:border-secondary/50 transition-all">
              <span className="font-label text-[10px] uppercase text-slate-500 tracking-widest">{stat.label}</span>
              <div className="mt-2">
                <span className="text-2xl font-headline font-bold text-slate-100">{stat.value}</span>
                <span className={cn(
                  "text-xs ml-2 font-label",
                  stat.color === 'secondary' ? "text-secondary" : stat.color === 'primary' ? "text-primary" : stat.color === 'tertiary' ? "text-tertiary" : "text-slate-400"
                )}>
                  {stat.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-headline text-xl font-bold">All Assets</h2>
          <div className="flex gap-2">
            {['1H', '24H', '7D'].map((t) => (
              <button key={t} className={cn(
                "text-xs px-3 py-1.5 rounded border transition-all",
                t === '24H' ? "bg-secondary/20 text-secondary border-secondary" : "bg-surface text-slate-400 border-outline hover:border-secondary/50"
              )}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-surface border border-outline rounded-2xl overflow-hidden backdrop-blur-sm">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-high/50 font-label text-[10px] uppercase tracking-widest text-slate-500">
              <tr>
                <th className="py-4 px-6 font-medium">#</th>
                <th className="py-4 px-6 font-medium">Asset</th>
                <th className="py-4 px-6 font-medium">Price</th>
                <th className="py-4 px-6 font-medium">24h Change</th>
                <th className="py-4 px-6 font-medium">24h Volume</th>
                <th className="py-4 px-6 font-medium">Market Cap</th>
                <th className="py-4 px-6 font-medium text-right">Trend (7d)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline/50 font-sans text-sm">
              {assets.map((asset) => (
                <tr key={asset.id} className="hover:bg-white/5 transition-colors group">
                  <td className="py-5 px-6 text-slate-500 font-label">{asset.id}</td>
                  <td className="py-5 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-surface-high flex items-center justify-center border border-outline/30 font-bold text-[10px]">
                        {asset.symbol}
                      </div>
                      <div>
                        <div className="font-bold text-slate-100">{asset.name}</div>
                        <div className="text-[10px] text-slate-500 font-label">{asset.symbol}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-5 px-6 font-headline font-semibold">{asset.price}</td>
                  <td className="py-5 px-6">
                    <span className={cn(
                      "font-label",
                      asset.positive ? "text-secondary neon-glow-secondary" : "text-primary neon-glow-primary"
                    )}>
                      {asset.change}
                    </span>
                  </td>
                  <td className="py-5 px-6 text-slate-400 font-label">{asset.volume}</td>
                  <td className="py-5 px-6 text-slate-400 font-label">{asset.cap}</td>
                  <td className="py-5 px-6 text-right">
                    <div className="inline-block">
                      <MiniChart positive={asset.positive} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="p-6 bg-surface/30 text-center">
            <button className="font-label text-xs uppercase tracking-widest text-secondary hover:text-secondary-container transition-colors">
              Load More Assets
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
