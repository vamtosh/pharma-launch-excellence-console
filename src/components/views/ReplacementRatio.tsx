import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart, Line, Cell } from 'recharts';
import { ArrowUpRight, ArrowDownRight, Info } from 'lucide-react';

const ratioData = [
  { q: 'FY25 Q1', loe: 80, launch: 72, ratio: 0.90 },
  { q: 'FY25 Q2', loe: 95, launch: 88, ratio: 0.93 },
  { q: 'FY25 Q3', loe: 120, launch: 110, ratio: 0.92 },
  { q: 'FY25 Q4', loe: 150, launch: 135, ratio: 0.90 },
  { q: 'FY26 Q1', loe: 240, launch: 210, ratio: 0.88 },
  { q: 'FY26 Q2', loe: 220, launch: 238, ratio: 1.08 },
  { q: 'FY26 Q3', loe: 180, launch: 215, ratio: 1.19 },
  { q: 'FY26 Q4', loe: 160, launch: 200, ratio: 1.25 },
  { q: 'FY27 Q1', loe: 140, launch: 195, ratio: 1.39 },
  { q: 'FY27 Q2', loe: 130, launch: 185, ratio: 1.42 },
];

export const ReplacementRatio: React.FC = () => {
  const [selectedQ, setSelectedQ] = useState(ratioData[5]); // FY26 Q2

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between px-2">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Replacement Ratio</h1>
          <p className="text-sm text-zinc-500 italic">Quarterly revenue replacement efficacy vs. LOE events.</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-white border border-zinc-200 rounded-[2rem] p-8 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">LOE Loss vs Launch Gain (€M)</h3>
            <div className="flex items-center gap-4 text-[10px] font-bold">
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded bg-zinc-400" /> LOE Loss</div>
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded bg-accent border border-zinc-200" /> Launch Gain</div>
            </div>
          </div>

          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={ratioData} onMouseMove={(state: any) => {
                if (state?.activePayload) setSelectedQ(state.activePayload[0].payload);
              }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                <XAxis dataKey="q" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#a1a1aa' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#a1a1aa' }} />
                <Tooltip 
                   cursor={{ fill: '#f8fafc', radius: 4 }}
                   contentStyle={{ backgroundColor: '#fff', borderRadius: '1rem', border: '1px solid #e4e4e7', fontSize: '11px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="loe" fill="#18181b" radius={[4, 4, 0, 0]} barSize={24} />
                <Bar dataKey="launch" fill="#e2ff3b" radius={[4, 4, 0, 0]} barSize={24} />
                <Line type="monotone" dataKey="ratio" stroke="#18181b" strokeWidth={3} dot={{ r: 4, fill: '#18181b', strokeWidth: 2, stroke: '#fff' }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-zinc-200 rounded-[2rem] p-8 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Quarter View</h3>
              <span className="text-xs font-black text-zinc-900 bg-accent px-2 py-0.5 rounded-full">{selectedQ.q}</span>
            </div>

            <div className="space-y-6">
              <div className="p-5 bg-zinc-50 rounded-2xl border border-zinc-100 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-zinc-900 rounded-xl">
                    <ArrowDownRight className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-zinc-400 tracking-widest">Revenue Lost</div>
                    <div className="text-2xl font-semibold font-mono tracking-tighter">€{selectedQ.loe}M</div>
                  </div>
                </div>
              </div>

              <div className="p-5 bg-accent/20 rounded-2xl border border-accent/30 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-zinc-900 rounded-xl">
                    <ArrowUpRight className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-zinc-500 tracking-widest">Revenue Gained</div>
                    <div className="text-2xl font-semibold font-mono tracking-tighter text-zinc-900">€{selectedQ.launch}M</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-zinc-100 mt-8">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-semibold text-zinc-500 tracking-tight">Replacement Efficacy</span>
              <span className={`text-2xl font-bold font-mono tracking-tighter ${selectedQ.ratio >= 1 ? 'text-green-600' : 'text-red-500'}`}>
                {selectedQ.ratio.toFixed(2)}x
              </span>
            </div>
            <div className="w-full bg-zinc-100 h-2 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-700 rounded-full ${selectedQ.ratio >= 1 ? 'bg-zinc-900' : 'bg-red-500'}`}
                style={{ width: `${Math.min(selectedQ.ratio * 50, 100)}%` }}
              />
            </div>
            <p className="text-[11px] text-zinc-400 mt-4 italic leading-tight">
              Ratio {selectedQ.ratio >= 1 ? 'outperforms' : 'lags'} the minimum growth target of 1.20x required for full revenue replacement.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-zinc-200 rounded-[2rem] p-8 shadow-sm">
        <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-8">Performance Drivers</h3>
        <div className="grid grid-cols-2 gap-x-16 gap-y-6">
          {[
            { label: 'Indication uptake faster than plan', impact: 0.8, color: 'bg-zinc-900' },
            { label: 'Pricing better than plan', impact: 0.4, color: 'bg-zinc-900' },
            { label: 'SG&A efficiency gains', impact: 0.5, color: 'bg-zinc-900' },
            { label: 'Launch timing slip', impact: -0.6, color: 'bg-zinc-300' },
            { label: 'Payer access delay', impact: -0.8, color: 'bg-zinc-300' },
            { label: 'Competitive entry', impact: -0.3, color: 'bg-zinc-300' },
          ].map((driver, i) => (
            <div key={i} className="flex items-center gap-6">
              <div className="w-1/3 text-[11px] font-bold text-zinc-500 uppercase tracking-tight leading-tight">{driver.label}</div>
              <div className="flex-1 h-2.5 bg-zinc-100 rounded-full relative overflow-hidden">
                <div 
                  className={`h-full absolute top-0 ${driver.color} transition-all duration-1000 ease-out`}
                  style={{ 
                    left: driver.impact > 0 ? '50%' : `${50 + driver.impact * 50}%`,
                    width: `${Math.abs(driver.impact) * 50}%`
                  }}
                />
                <div className="absolute left-1/2 top-0 w-px h-full bg-zinc-200 z-10" />
              </div>
              <div className={`w-12 text-xs font-bold font-mono text-right ${driver.impact > 0 ? 'text-zinc-900' : 'text-zinc-400'}`}>
                {driver.impact > 0 ? '+' : ''}{Math.abs(driver.impact * 100).toFixed(0)}%
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
