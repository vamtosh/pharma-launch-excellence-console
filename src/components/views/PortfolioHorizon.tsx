import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { seedData, generateTimelineData } from '../../data';
import { AlertTriangle, CheckCircle2, Clock } from 'lucide-react';

const { products, launchAssets } = seedData();
const data = generateTimelineData(products, launchAssets);

const PRODUCT_COLORS: Record<string, string> = {
  'Cardiozen': '#0F4C5C',
  'NeuroLift XR': '#236F82',
  'Hepatosolve': '#3D8E9E',
  'NeuroBalance': '#5F8D7A',
  'OncoTarget-7': '#7EB29B',
  'CardioRise': '#A3CCB6'
};

export const PortfolioHorizon: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between px-2">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 font-display">Portfolio Horizon</h1>
          <p className="text-sm text-zinc-500 italic mt-1">Revenue trajectory and LOE-exposed gaps over 36 months.</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-white border border-zinc-200 rounded-[2rem] p-8 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Net Revenue Trajectory (€M)</h3>
            <div className="flex items-center gap-4 text-[10px] font-bold">
              <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-zinc-900" /> Marketed</div>
              <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-500" /> Launch Assets</div>
            </div>
          </div>
          
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#a1a1aa' }} 
                  label={{ value: 'Months', position: 'bottom', fontSize: 10, offset: 0, fill: '#a1a1aa' }}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#a1a1aa' }}
                  tickFormatter={(val) => `€${val}M`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '1rem', border: '1px solid #e4e4e7', fontSize: '11px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="Cardiozen" stackId="1" stroke="#18181b" fill="#18181b" fillOpacity={0.9} />
                <Area type="monotone" dataKey="NeuroLift XR" stackId="1" stroke="#27272a" fill="#27272a" fillOpacity={0.7} />
                <Area type="monotone" dataKey="Hepatosolve" stackId="1" stroke="#3f3f46" fill="#3f3f46" fillOpacity={0.5} />
                <Area type="monotone" dataKey="OncoGuard" stackId="1" stroke="#52525b" fill="#52525b" fillOpacity={0.3} />

                <Area type="monotone" dataKey="NeuroBalance" stackId="2" stroke="#e2ff3b" fill="#e2ff3b" fillOpacity={0.8} />
                <Area type="monotone" dataKey="OncoTarget-7" stackId="2" stroke="#bef264" fill="#bef264" fillOpacity={0.6} />
                <Area type="monotone" dataKey="CardioRise" stackId="2" stroke="#84cc16" fill="#84cc16" fillOpacity={0.4} />

                <ReferenceLine x={8} stroke="#ef4444" strokeDasharray="3 3" label={{ value: 'LOE: Cardiozen', position: 'top', fill: '#ef4444', fontSize: 10, fontWeight: 700 }} />
                <ReferenceLine x={19} stroke="#ef4444" strokeDasharray="3 3" label={{ value: 'LOE: NeuroLift', position: 'top', fill: '#ef4444', fontSize: 10, fontWeight: 700 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-zinc-900 text-white rounded-[2rem] p-8 shadow-xl flex flex-col justify-between h-full">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-8">Revenue at Risk</h3>
              <div className="space-y-8">
                <div>
                  <div className="text-[10px] font-bold text-zinc-500 mb-1 uppercase tracking-widest">LOE Exposure (24M)</div>
                  <div className="text-4xl font-semibold font-mono text-white tracking-tighter">€1.84B</div>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-zinc-500 mb-1 uppercase tracking-widest">Launch Contribution</div>
                  <div className="text-4xl font-semibold font-mono text-accent tracking-tighter">€1.31B</div>
                </div>
                <div className="pt-8 border-t border-zinc-800">
                  <div className="text-[10px] font-bold text-zinc-500 mb-1 uppercase tracking-widest">24-Month Gap</div>
                  <div className="flex items-baseline gap-3">
                    <div className="text-4xl font-semibold font-mono text-delta-neg tracking-tighter">€530M</div>
                    <span className="bg-delta-neg/20 text-delta-neg text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest">Urgent</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-zinc-800 space-y-3">
              <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Confidence Bound</div>
              {[
                { label: 'Base Case', val: '€530M', color: 'bg-accent' },
                { label: 'Conservative', val: '€780M', color: 'bg-zinc-700' },
              ].map((s, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${s.color}`} />
                    <span className="text-zinc-400 font-medium">{s.label}</span>
                  </div>
                  <span className="font-mono font-bold">{s.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-zinc-200 rounded-[2rem] shadow-sm overflow-hidden p-2">
        <div className="px-6 pt-6 pb-2">
          <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Launch Asset Watchlist</h3>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">
              <th className="px-6 py-4">Asset</th>
              <th className="px-6 py-4">Indication</th>
              <th className="px-6 py-4">Launch</th>
              <th className="px-6 py-4 text-center">vPlan</th>
              <th className="px-6 py-4">Peak Sales</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="text-sm border-t border-zinc-50">
            {launchAssets.map((asset) => (
              <tr key={asset.id} className="hover:bg-zinc-50 transition-colors group">
                <td className="px-6 py-5">
                   <div className="font-semibold text-zinc-900">{asset.name}</div>
                   <div className="text-[10px] text-zinc-400 uppercase font-medium">{asset.therapeuticArea}</div>
                </td>
                <td className="px-6 py-5 text-zinc-500 font-medium">{asset.indication}</td>
                <td className="px-6 py-5 font-mono text-xs text-zinc-400">{asset.launchMonth < 0 ? `L-M${Math.abs(asset.launchMonth)}` : `T-${asset.launchMonth}M`}</td>
                <td className="px-6 py-5">
                  <div className="flex items-center justify-center">
                    <span className={`font-mono font-bold text-xs ${asset.quarterlyRevenueVsPlan >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {asset.quarterlyRevenueVsPlan > 0 ? '+' : ''}{asset.quarterlyRevenueVsPlan}%
                    </span>
                  </div>
                </td>
                <td className="px-6 py-5 font-mono font-semibold text-zinc-700">€{asset.peakSales}M</td>
                <td className="px-6 py-5">
                  <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight ${
                    asset.status === 'On Track' ? 'bg-green-100 text-green-700' :
                    asset.status === 'At Risk' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {asset.status}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
