import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Info, Sparkles, UserCheck, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

const cohortData = [
  { month: 0, c1: 0, c2: 0, c3: 0 },
  { month: 1, c1: 20, c2: 0, c3: 0 },
  { month: 2, c1: 45, c2: 15, c3: 0 },
  { month: 4, c1: 85, c2: 40, c3: 20 },
  { month: 6, c1: 120, c2: 75, c3: 50 },
  { month: 9, c1: 170, c2: 130, c3: 100 },
  { month: 12, c1: 210, c2: 180, c3: 160 },
];

const launchAssets = [
  { name: 'NeuroBalance', progress: 62, status: 'pos', insights: 'Strong KOL depth-of-prescribing; expansion to mid-decile primary care needed.' },
  { name: 'OncoTarget-7', progress: 15, status: 'neg', insights: 'High KOL penetration (88%) but low community adoption (12%). Reallocate med-affairs to community outreach.' },
  { name: 'CardioRise', progress: -12, status: 'neg', insights: 'Prescriber saturation reached in KOL segments. Spend efficiency dropping below 0.6x.' },
  { name: 'RareGenix', progress: 45, status: 'pos', insights: 'Excellent cohort adoption curves. Candidate for immediate budget injection to accelerate Nordic rollout.' },
  { name: 'ImmunoFlex', progress: 2, status: 'pos', insights: 'Stable growth across all prescriber deciles. Maintaining plan targets.' },
  { name: 'WomensVita', progress: 0, status: 'neu', insights: 'Initial launch curve tracking to plan. Early adopters showing consistent repeat prescribing.' },
  { name: 'HepatoNext', progress: 0, status: 'neu', insights: 'Pre-launch diagnostics showing high identification rates in UK and Sweden.' },
  { name: 'DermaSense', progress: 5, status: 'pos', insights: 'Moderate uptake in specialist dermatology. Increasing focus on digital omnichannel engagements.' },
];

export const LaunchCohorts: React.FC = () => {
  const [selectedAsset, setSelectedAsset] = useState<typeof launchAssets[0] | null>(null);

  return (
    <div className="space-y-6 relative min-h-[800px]">
      <div className="flex items-center justify-between px-2">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Launch Cohorts</h1>
          <p className="text-sm text-zinc-500 italic">Longitudinal prescriber uptake by launch month cohorts.</p>
        </div>
        <div className="flex items-center gap-2 bg-white border border-zinc-200 rounded-2xl p-1 shadow-sm">
          {['Prescribers', 'Patients', 'Revenue'].map((t) => (
            <button key={t} className={`px-4 py-2 text-[10px] font-bold uppercase tracking-wider rounded-xl transition-all ${
              t === 'Prescribers' ? 'bg-zinc-900 text-white shadow-sm' : 'text-zinc-500 hover:bg-zinc-50'
            }`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {launchAssets.map((asset, i) => (
          <div 
            key={i} 
            onClick={() => setSelectedAsset(asset)}
            className="group bg-white border border-zinc-200 rounded-3xl p-6 shadow-sm hover:border-zinc-900 transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-bold text-zinc-900 truncate pr-2">{asset.name}</span>
              <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded-full ${
                asset.status === 'pos' ? 'bg-green-100 text-green-700' : 
                asset.status === 'neg' ? 'bg-red-100 text-red-700' : 
                'bg-zinc-100 text-zinc-500'
              }`}>
                {asset.progress > 0 ? '+' : ''}{asset.progress}%
              </span>
            </div>

            <div className="h-28 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={cohortData}>
                  <Tooltip 
                    contentStyle={{ fontSize: '10px', padding: '4px', borderRadius: '8px' }}
                    labelStyle={{ display: 'none' }}
                  />
                  <Line type="monotone" dataKey="c1" stroke="#18181b" strokeWidth={2.5} dot={false} />
                  <Line type="monotone" dataKey="c2" stroke="#71717a" strokeWidth={1.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 pt-4 border-t border-zinc-50 grid grid-cols-2 gap-2 text-[10px] uppercase font-bold text-zinc-400">
              <div className="flex flex-col">
                <span>Coverage</span>
                <span className="text-zinc-900">42%</span>
              </div>
              <div className="flex flex-col text-right">
                <span>Decay</span>
                <span className="text-zinc-900">0.82</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {selectedAsset && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 0.4 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setSelectedAsset(null)}
              className="fixed inset-0 bg-zinc-900 z-40" 
            />
            <motion.div 
              initial={{ x: '100%' }} 
              animate={{ x: 0 }} 
              exit={{ x: '100%' }} 
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 h-screen w-[450px] bg-white border-l border-zinc-200 z-50 p-10 shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between mb-10">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-zinc-900">{selectedAsset.name}</h2>
                  <p className="text-[10px] text-zinc-400 uppercase font-black tracking-widest mt-1">Asset Performance Profile</p>
                </div>
                <button onClick={() => setSelectedAsset(null)} className="p-3 hover:bg-zinc-100 rounded-2xl transition-colors">
                  <X className="w-5 h-5 text-zinc-400" />
                </button>
              </div>

              <div className="space-y-10 flex-1 overflow-y-auto pr-2 no-scrollbar">
                <div className="p-6 bg-accent rounded-3xl border border-zinc-200 relative overflow-hidden">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-5 h-5 text-zinc-900" />
                    <span className="text-[10px] font-black text-zinc-900 uppercase tracking-widest">Protocol Insight</span>
                  </div>
                  <p className="text-base font-bold text-zinc-900 leading-tight">
                    "{selectedAsset.insights}"
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Prescriber Segments</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-6 bg-zinc-50 rounded-3xl border border-zinc-100">
                      <div className="text-3xl font-bold font-mono text-zinc-900 tracking-tighter">88%</div>
                      <div className="text-[10px] text-zinc-400 font-bold uppercase mt-2">KOL Depth</div>
                    </div>
                    <div className="p-6 bg-zinc-50 rounded-3xl border border-zinc-100">
                      <div className="text-3xl font-bold font-mono text-zinc-900 tracking-tighter">12%</div>
                      <div className="text-[10px] text-zinc-400 font-bold uppercase mt-2">Community</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                   <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Retention Model</h3>
                   <div className="h-48 bg-zinc-50 rounded-3xl border border-zinc-100 flex items-center justify-center p-8">
                      <div className="w-full flex items-end gap-2 h-full">
                        <div className="flex-1 bg-zinc-200 h-full rounded-t-lg" />
                        <div className="flex-1 bg-zinc-200 h-[80%] rounded-t-lg" />
                        <div className="flex-1 bg-zinc-900 h-[65%] rounded-t-lg" />
                        <div className="flex-1 bg-zinc-200 h-[50%] rounded-t-lg" />
                      </div>
                   </div>
                </div>
              </div>

              <div className="pt-10 border-t border-zinc-100 mt-auto">
                <button className="w-full bg-zinc-900 text-white py-4 rounded-3xl font-bold text-sm shadow-xl shadow-zinc-900/20 hover:shadow-2xl transition-all active:scale-[0.98]">
                  Export Intelligence Briefing
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
