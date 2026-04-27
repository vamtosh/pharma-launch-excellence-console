import React, { useState } from 'react';
import { MARKETS, seedData } from '../../data';
import { AlertCircle, CheckCircle2, Clock, XCircle, MoreHorizontal, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

const { launchAssets, marketAccess } = seedData();

const STATUS_ICONS = {
  Full: { icon: CheckCircle2, color: 'text-delta-pos', bg: 'bg-emerald-50', label: 'Full Reimbursement' },
  Conditional: { icon: Clock, color: 'text-delta-warn', bg: 'bg-amber-50', label: 'Conditional' },
  Review: { icon: Clock, color: 'text-slate-400', bg: 'bg-slate-50', label: 'Under Review' },
  Pending: { icon: MoreHorizontal, color: 'text-slate-300', bg: 'bg-slate-50', label: 'Pending' },
  Declined: { icon: XCircle, color: 'text-delta-neg', bg: 'bg-red-50', label: 'Declined' },
};

export const MarketAccess: React.FC = () => {
  const [selectedCell, setSelectedCell] = useState<any>(null);

  const getStatus = (assetId: string, marketId: string) => {
    return marketAccess.find(ma => ma.assetId === assetId && ma.marketId === marketId);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between px-2">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Market Access Friction</h1>
          <p className="text-sm text-zinc-500 italic">Regulatory and reimbursement velocity tracking across EMEA.</p>
        </div>
        <div className="flex gap-4">
           <div className="bg-white border border-zinc-200 px-5 py-3 rounded-[1.5rem] flex items-center gap-4 shadow-sm">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest leading-none">Avg Days Reimbursement</span>
              <span className="text-2xl font-bold font-mono text-zinc-900 tracking-tighter">245d</span>
           </div>
           <div className="bg-white border border-zinc-200 px-5 py-3 rounded-[1.5rem] flex items-center gap-4 shadow-sm">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest leading-none">Declination Rate</span>
              <span className="text-2xl font-bold font-mono text-delta-neg tracking-tighter">4.2%</span>
           </div>
        </div>
      </div>

      <div className="bg-white border border-zinc-200 rounded-[2rem] shadow-sm overflow-hidden p-2">
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-zinc-400 border-b border-zinc-50">
                <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest sticky left-0 bg-white z-10">Asset \ Market</th>
                {MARKETS.map(market => (
                  <th key={market.id} className="px-4 py-6 text-[10px] font-bold uppercase tracking-widest text-center min-w-[120px]">
                    {market.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="">
              {launchAssets.map(asset => (
                <tr key={asset.id} className="hover:bg-zinc-50 transition-colors group">
                  <td className="px-8 py-6 sticky left-0 bg-white group-hover:bg-zinc-50 z-10 border-r border-zinc-50 min-w-[200px]">
                    <div className="font-bold text-zinc-900 text-sm">{asset.name}</div>
                    <div className="text-[10px] font-bold text-zinc-400 uppercase mt-1 tracking-tight">{asset.therapeuticArea}</div>
                  </td>
                  {MARKETS.map(market => {
                    const statusObj = getStatus(asset.id, market.id)!;
                    const config = STATUS_ICONS[statusObj.status];
                    return (
                      <td 
                        key={market.id} 
                        onClick={() => setSelectedCell({ asset, market, status: statusObj })}
                        className={`px-4 py-6 cursor-pointer group/cell`}
                      >
                        <div className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center justify-center gap-1.5 shadow-sm active:scale-95 ${
                          statusObj.status === 'Full' ? 'bg-zinc-900 border-zinc-900 text-white' :
                          statusObj.status === 'Conditional' ? 'bg-zinc-100 border-zinc-200 text-zinc-600' :
                          statusObj.status === 'Review' ? 'bg-white border-zinc-100 text-zinc-400' :
                          'bg-red-50 border-red-100 text-red-500'
                        }`}>
                          <config.icon className={`w-4 h-4 transition-transform group-hover/cell:scale-110`} />
                          <span className="text-[10px] font-black font-mono">{statusObj.daysInState}d</span>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {selectedCell && (
          <>
            <motion.div 
               initial={{ opacity: 0 }} animate={{ opacity: 0.4 }} exit={{ opacity: 0 }} 
               onClick={() => setSelectedCell(null)}
               className="fixed inset-0 bg-zinc-900 z-40 transition-opacity" 
            />
            <motion.div 
               initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} 
               transition={{ type: 'spring', damping: 30, stiffness: 300 }}
               className="fixed right-0 top-0 h-screen w-[450px] bg-white border-l border-zinc-200 z-50 p-10 shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between mb-10">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-zinc-900">{selectedCell.asset.name}</h2>
                  <p className="text-[10px] text-zinc-400 uppercase font-black tracking-widest mt-1">{selectedCell.market.name} / Access Depth</p>
                </div>
                <button onClick={() => setSelectedCell(null)} className="p-3 hover:bg-zinc-100 rounded-2xl transition-colors">
                  <X className="w-5 h-5 text-zinc-400" />
                </button>
              </div>

              <div className="space-y-10 flex-1 overflow-y-auto pr-2 no-scrollbar">
                <div className={`p-8 rounded-[2.5rem] border-2 shadow-xl flex items-center justify-between transition-all ${
                   selectedCell.status.status === 'Full' ? 'bg-zinc-900 border-zinc-900 text-white' : 'bg-zinc-50 border-zinc-100 text-zinc-900'
                }`}>
                  <div className="flex items-center gap-6">
                    <div className="p-4 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-md">
                      {React.createElement(STATUS_ICONS[selectedCell.status.status].icon, { className: `w-6 h-6` })}
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">Status</div>
                      <div className={`text-2xl font-bold tracking-tighter`}>
                        {STATUS_ICONS[selectedCell.status.status].label}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">Duration</div>
                    <div className="text-3xl font-bold font-mono tracking-tighter">{selectedCell.status.daysInState}d</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Payer Intelligence</h3>
                  <div className="p-8 border border-zinc-100 rounded-[2rem] bg-zinc-50/50 space-y-6">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-zinc-400 font-medium">Reimbursement Body</span>
                      <span className="font-bold text-zinc-900">{selectedCell.market.id === 'UK' ? 'NICE / GMMMG' : 'National Ministry of Health'}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-zinc-400 font-medium">Expected Time to Decision</span>
                      <span className="font-bold text-zinc-900">{selectedCell.market.reimbursementTimeline * 30} Days</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-zinc-400 font-medium">Agreement Type</span>
                      <span className="font-bold text-zinc-900">Price-Volume Hybrid</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Interaction Timeline</h3>
                  <div className="space-y-8 relative ml-4 pl-10 border-l-2 border-zinc-100">
                    {[
                      { date: 'Apr 12, 2026', event: 'HTA Submission updated with additional safety data.', actor: 'Regulatory Affairs' },
                      { date: 'Mar 02, 2026', event: 'Initial price negotiation meeting completed.', actor: 'Market Access Lead' },
                      { date: 'Jan 28, 2026', event: 'Health Ministry requested additional evidence.', actor: 'Payer Admin' },
                    ].map((step, i) => (
                      <div key={i} className="relative">
                        <div className="absolute -left-[51px] top-1 w-6 h-6 bg-white border-4 border-zinc-100 rounded-full z-10" />
                        <div className="text-[10px] font-black text-zinc-300 uppercase tracking-widest mb-1">{step.date}</div>
                        <div className="text-base font-bold text-zinc-900 leading-tight mb-1">{step.event}</div>
                        <div className="text-[10px] text-zinc-400 font-black uppercase tracking-widest">— {step.actor}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-8 bg-accent rounded-[2.5rem] border border-zinc-200">
                   <div className="flex items-center gap-3 mb-4 text-zinc-900">
                     <AlertCircle className="w-5 h-5" />
                     <span className="text-[10px] uppercase font-black tracking-widest">Protocol Escalation</span>
                   </div>
                   <p className="text-base font-bold text-zinc-900 leading-snug">
                     Negotiation cycle (142d) is 22% higher than {selectedCell.market.name} median. Recommend elevating communication to Regional Health Director.
                   </p>
                </div>
              </div>

              <div className="pt-10 border-t border-zinc-100 mt-auto">
                 <button className="w-full bg-zinc-900 text-white py-4 rounded-3xl font-bold text-sm flex items-center justify-center gap-3 shadow-xl shadow-zinc-900/20 hover:scale-[1.02] transition-all active:scale-[0.98]">
                   Elevate Escalation Pathway
                   <ArrowUpRight className="w-5 h-5 text-accent" />
                 </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
