import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ZAxis, ReferenceLine, Label, BarChart, Bar, Legend, Cell } from 'recharts';
import { seedData, generateEfficiencyData } from '../../data';

const { launchAssets } = seedData();
const efficiencyData = generateEfficiencyData(launchAssets);

const compositionData = [
  { name: 'CardioRise', sales: 45, medical: 20, marketing: 15, access: 10, digital: 10 },
  { name: 'OncoTarget-7', sales: 30, medical: 35, marketing: 10, access: 15, digital: 10 },
  { name: 'NeuroBalance', sales: 40, medical: 15, marketing: 20, access: 15, digital: 10 },
  { name: 'RareGenix', sales: 15, medical: 50, marketing: 10, access: 20, digital: 5 },
  { name: 'ImmunoFlex', sales: 40, medical: 20, marketing: 20, access: 10, digital: 10 },
];

export const SGAEfficiency: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between px-2">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">SG&A Efficiency</h1>
          <p className="text-sm text-zinc-500 italic">Incremental revenue generation vs total launch spend.</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-white border border-zinc-200 rounded-[2rem] p-8 shadow-sm">
          <div className="mb-8 flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Efficiency Matrix (Asset x Market)</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5 text-[10px] font-bold"><div className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> High Efficiency</div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold"><div className="w-2.5 h-2.5 rounded-full bg-amber-500" /> At Par</div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold"><div className="w-2.5 h-2.5 rounded-full bg-red-500" /> Inefficient</div>
            </div>
          </div>

          <div className="h-[450px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                <XAxis 
                  type="number" 
                  dataKey="spend" 
                  name="SG&A Spend" 
                  unit="M" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#a1a1aa' }}
                >
                  <Label value="Total Launch SG&A (€M)" position="bottom" offset={0} style={{ fontSize: 10, fill: '#a1a1aa', fontWeight: 700 }} />
                </XAxis>
                <YAxis 
                   type="number" 
                   dataKey="revenue" 
                   name="Incremental Revenue" 
                   unit="M" 
                   axisLine={false} 
                   tickLine={false} 
                   tick={{ fontSize: 10, fill: '#a1a1aa' }}
                >
                  <Label value="Incremental Revenue (€M)" angle={-90} position="left" style={{ fontSize: 10, fill: '#a1a1aa', fontWeight: 700 }} />
                </YAxis>
                <ZAxis range={[50, 400]} />
                <Tooltip 
                  cursor={{ strokeDasharray: '3 3' }} 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '1rem', border: '1px solid #e4e4e7', fontSize: '11px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <ReferenceLine segment={[{ x: 0, y: 0 }, { x: 60, y: 120 }]} stroke="#10b981" strokeDasharray="3 3" opacity={0.3} />
                <ReferenceLine segment={[{ x: 0, y: 0 }, { x: 60, y: 60 }]} stroke="#f59e0b" strokeDasharray="3 3" opacity={0.3} />
                <ReferenceLine segment={[{ x: 0, y: 0 }, { x: 60, y: 30 }]} stroke="#ef4444" strokeDasharray="3 3" opacity={0.3} />
                
                <Scatter name="Efficiency" data={efficiencyData} fill="#18181b">
                   {efficiencyData.map((entry, index) => (
                     <Cell 
                        key={`cell-${index}`} 
                        fill={entry.efficiency < 0.5 ? '#10b981' : entry.efficiency < 1 ? '#f59e0b' : '#ef4444'} 
                        fillOpacity={0.8}
                      />
                   ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
            
            <div className="absolute top-4 right-12 text-[10px] text-emerald-700 font-bold bg-white px-3 py-1.5 rounded-xl border border-zinc-200 shadow-sm italic">
              RareGenix: Efficiency Cluster
            </div>
          </div>
        </div>

        <div className="bg-white border border-zinc-200 rounded-[2rem] p-8 shadow-sm flex flex-col">
          <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-8">SG&A Composition</h3>
          
          <div className="h-[350px] w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={compositionData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f4f4f5" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#18181b' }} width={80} />
                <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '1rem', border: '1px solid #e4e4e7' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', paddingTop: '20px' }} />
                <Bar dataKey="sales" name="Sales Force" stackId="a" fill="#18181b" radius={[4, 0, 0, 4]} barSize={12} />
                <Bar dataKey="medical" name="Medical Affairs" stackId="a" fill="#3f3f46" barSize={12} />
                <Bar dataKey="marketing" name="Marketing" stackId="a" fill="#71717a" barSize={12} />
                <Bar dataKey="access" name="Market Access" stackId="a" fill="#a1a1aa" barSize={12} />
                <Bar dataKey="digital" name="Digital" stackId="a" fill="#e2ff3b" radius={[0, 4, 4, 0]} barSize={12} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-8 pt-8 border-t border-zinc-100">
             <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-6">Efficiency Benchmark</div>
             <div className="space-y-4">
               <div className="flex justify-between items-center text-xs">
                 <span className="text-zinc-400 font-medium tracking-tight">Sales Productivity</span>
                 <span className="font-mono font-bold text-zinc-900 border-b border-accent px-1">€1.4M / FTE</span>
               </div>
               <div className="flex justify-between items-center text-xs">
                 <span className="text-zinc-400 font-medium tracking-tight">Access Net Gain</span>
                 <span className="font-mono font-bold text-zinc-900 border-b border-accent px-1">+18%</span>
               </div>
               <div className="flex justify-between items-center text-xs">
                 <span className="text-zinc-400 font-medium tracking-tight">Digital Channel Efficacy</span>
                 <span className="font-mono font-bold text-zinc-900 border-b border-accent px-1">2.8x ROI</span>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
