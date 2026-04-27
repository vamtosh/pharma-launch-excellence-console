import React, { useState } from 'react';
import { Minus, Plus, ArrowRight, Download, Shield, Zap, TrendingUp, AlertTriangle, Scale, X, FileText } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export const ReallocationLab: React.FC = () => {
  const [allocations, setAllocations] = useState([
    { asset: 'CardioRise', market: 'Italy', spend: 22, efficiency: 'Low' },
    { asset: 'CardioRise', market: 'Spain', spend: 18, efficiency: 'Low' },
    { asset: 'OncoTarget-7', market: 'Germany', spend: 45, efficiency: 'High' },
    { asset: 'RareGenix', market: 'Nordics', spend: 12, efficiency: 'High' },
  ]);

  const [proposedChange, setProposedChange] = useState(0);
  const [isExporting, setIsExporting] = useState(false);

  const handleAdjust = (index: number, delta: number) => {
    const newAlloc = [...allocations];
    newAlloc[index].spend = Math.max(0, newAlloc[index].spend + delta);
    setAllocations(newAlloc);
    setProposedChange(prev => prev + 1);
  };

  const currentRatio = 1.08;
  const projectedRatio = 1.08 + (proposedChange * 0.04);

  return (
    <div className="space-y-6 min-h-[850px]">
      <div className="flex items-center justify-between px-2">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Reallocation Lab</h1>
          <p className="text-sm text-zinc-500 italic">Live scenario modeling for portfolio revenue optimization.</p>
        </div>
        <div className="flex gap-4">
           <div className="bg-white border border-zinc-200 px-5 py-3 rounded-[1.5rem] flex items-center gap-4 shadow-sm">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest leading-none">Net Change Managed</span>
              <span className="text-2xl font-bold font-mono text-zinc-900 tracking-tighter">€{proposedChange * 5}M</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-white border border-zinc-200 rounded-[2rem] shadow-sm overflow-hidden p-2">
            <div className="p-8 pb-4 flex justify-between items-center">
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Allocation Controller</h3>
              <span className="text-[10px] font-bold text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded-full">FY26 Q2 CYCLE</span>
            </div>
            
            <div className="">
              {allocations.map((alloc, i) => (
                <div key={i} className="p-6 mx-2 my-2 bg-zinc-50 rounded-2xl border border-zinc-100 flex items-center justify-between hover:border-zinc-300 transition-colors">
                  <div className="space-y-2">
                    <div className="text-base font-bold text-zinc-900 tracking-tight">{alloc.asset} <span className="text-zinc-300 font-normal mx-1">—</span> {alloc.market}</div>
                    <div className="flex items-center gap-2">
                       <span className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter ${
                         alloc.efficiency === 'Low' ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'
                       }`}>
                         {alloc.efficiency} Efficiency
                       </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-8">
                    <div className="text-right">
                      <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Spend</div>
                      <div className="text-2xl font-semibold font-mono tracking-tighter">€{alloc.spend}M</div>
                    </div>
                    
                    <div className="flex items-center gap-1 bg-zinc-900 p-1.5 rounded-xl shadow-lg">
                      <button 
                        onClick={() => handleAdjust(i, -2)}
                        className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all text-white active:scale-90"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleAdjust(i, 2)}
                        className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all text-white active:scale-90"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-8 pt-4 flex justify-between items-center text-zinc-400">
               <span className="text-xs font-medium italic flex items-center gap-2">
                 <Scale className="w-4 h-4" />
                 Total reallocation must remain budget-neutral (+/- 0.5%).
               </span>
               <div className="flex items-center gap-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest">Model Drift</span>
                  <span className={`text-sm font-bold font-mono tracking-tighter ${proposedChange === 0 ? 'text-zinc-400' : 'text-zinc-900'}`}>
                    €0.0M
                  </span>
               </div>
            </div>
          </div>
          
          <div className="bg-zinc-900 text-white rounded-[2rem] p-10 shadow-2xl relative overflow-hidden group">
             <div className="relative z-10 flex items-center justify-between">
                <div className="space-y-2">
                  <h4 className="text-2xl font-bold tracking-tight text-white">Optimization Protocol</h4>
                  <p className="text-sm text-zinc-400 font-medium">Automatic identification of under-resourced efficiency clusters.</p>
                </div>
                <div className="p-4 bg-accent rounded-full shadow-[0_0_20px_rgba(226,255,59,0.3)]">
                   <Zap className="w-8 h-8 text-zinc-900" />
                </div>
             </div>
             <div className="mt-10 space-y-4 relative z-10">
                <div className="flex items-center justify-between text-xs bg-white/5 p-4 rounded-2xl backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors cursor-pointer group/item">
                   <div className="flex items-center gap-4">
                      <div className="w-2.5 h-2.5 rounded-full bg-accent" />
                      <span className="font-bold">Boost RareGenix (Nordics)</span>
                   </div>
                   <ArrowRight className="w-4 h-4 text-zinc-500 group-hover/item:translate-x-1 transition-transform" />
                </div>
                <div className="flex items-center justify-between text-xs bg-white/5 p-4 rounded-2xl backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors cursor-pointer group/item">
                   <div className="flex items-center gap-4">
                      <div className="w-2.5 h-2.5 rounded-full bg-accent" />
                      <span className="font-bold">Scale-up OncoTarget Community (FR)</span>
                   </div>
                   <ArrowRight className="w-4 h-4 text-zinc-500 group-hover/item:translate-x-1 transition-transform" />
                </div>
             </div>
             <div className="absolute top-0 right-0 w-80 h-80 bg-accent/20 rounded-full blur-[100px] -mr-40 -mt-40 pointer-events-none" />
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white border border-zinc-200 rounded-[2.5rem] shadow-sm p-10 space-y-12 h-full flex flex-col justify-between">
             <div className="space-y-10">
                <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Replacement Ratio Bridge
                </h3>
                <div className="relative h-24 flex items-center">
                  <div className="w-full h-2.5 bg-zinc-100 rounded-full absolute" />
                  <div className="w-1/2 h-6 bg-accent border border-zinc-200 rounded-full absolute -translate-y-2 opacity-20" style={{ left: '0' }} />
                  
                  <div className="absolute left-0 flex flex-col items-center">
                    <div className="text-2xl font-bold font-mono text-zinc-300 tracking-tighter">{currentRatio.toFixed(2)}x</div>
                    <div className="text-[10px] text-zinc-300 font-bold uppercase tracking-widest mt-2">Current</div>
                  </div>

                  <motion.div 
                    animate={{ left: `${(projectedRatio / 1.5) * 100}%` }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    className="absolute flex flex-col items-center top-0 -translate-y-10"
                  >
                    <div className="p-4 bg-zinc-900 text-white rounded-2xl shadow-xl relative scale-110">
                       <span className="text-2xl font-bold font-mono tracking-tighter">{projectedRatio.toFixed(2)}x</span>
                       <div className="absolute top-full left-1/2 -translate-x-1/2 border-[10px] border-transparent border-t-zinc-900" />
                    </div>
                    <div className="text-[10px] text-zinc-900 font-black uppercase mt-10 tracking-widest">Projected</div>
                  </motion.div>

                  <div className="absolute left-[80%] flex flex-col items-center">
                     <div className="w-px h-16 bg-zinc-200 border-l border-dashed border-zinc-300" />
                     <div className="text-[10px] text-zinc-300 font-bold uppercase mt-2 tracking-widest">Board Target (1.20x)</div>
                  </div>
                </div>
             </div>

             <div className="bg-zinc-50 rounded-3xl p-8 border border-zinc-100">
                <div className="flex items-center gap-3 mb-6">
                   <Shield className="w-5 h-5 text-zinc-900" />
                   <span className="text-[10px] font-black uppercase tracking-widest text-zinc-900">Recommendation Engine</span>
                </div>
                <p className="text-sm font-medium text-zinc-600 leading-relaxed italic">
                   Reallocating €40M from saturated segments to high-efficiency clusters is projected to close the FQ4 gap by 14% with minimal tail-risk.
                </p>
                <div className="mt-8 pt-8 border-t border-zinc-200/50 flex items-center gap-4">
                   <div className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Confidence Score</div>
                   <div className="flex-1 h-2 bg-zinc-200 rounded-full overflow-hidden">
                      <div className="h-full bg-zinc-900 w-[92%] rounded-full shadow-[0_0_10px_rgba(0,0,0,0.1)]" />
                   </div>
                   <div className="text-xs font-bold text-zinc-900 font-mono">92%</div>
                </div>
             </div>

             <div className="flex gap-4 pt-6">
                <button 
                  onClick={() => setIsExporting(true)}
                  className="flex-1 py-5 bg-zinc-900 text-white rounded-3xl font-bold flex items-center justify-center gap-3 shadow-2xl shadow-zinc-900/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  <FileText className="w-5 h-5 text-accent" />
                  Generate PIC Proposal
                </button>
             </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isExporting && (
          <>
            <motion.div 
               initial={{ opacity: 0 }} animate={{ opacity: 0.8 }} exit={{ opacity: 0 }} 
               onClick={() => setIsExporting(false)}
               className="fixed inset-0 bg-zinc-900 backdrop-blur-xl z-[60]" 
            />
            <motion.div 
               initial={{ opacity: 0, scale: 0.9, y: 40 }} 
               animate={{ opacity: 1, scale: 1, y: 0 }} 
               exit={{ opacity: 0, scale: 0.9, y: 40 }}
               className="fixed inset-0 m-auto w-[750px] h-fit bg-white rounded-[3rem] z-[70] shadow-2xl overflow-hidden border border-zinc-200"
            >
               <div className="p-6 bg-zinc-50 border-b border-zinc-100 flex justify-between items-center px-10">
                 <div className="flex items-center gap-3 text-zinc-500">
                   <FileText className="w-5 h-5 text-zinc-400" />
                   <span className="text-[10px] font-black uppercase tracking-widest">Preview: PIC_Recommendation_Q2_FY26.pdf</span>
                 </div>
                 <button onClick={() => setIsExporting(false)} className="p-2 hover:bg-zinc-200 rounded-2xl transition-colors">
                   <X className="w-6 h-6 text-zinc-400" />
                 </button>
               </div>
               
               <div className="p-16 space-y-12">
                 <div className="flex justify-between items-start">
                   <div className="space-y-4">
                     <div className="flex items-center gap-3">
                       <div className="w-8 h-8 bg-zinc-900 rounded-xl flex items-center justify-center text-white font-bold text-lg uppercase shadow-lg">P</div>
                       <span className="text-xl font-bold tracking-tight text-zinc-900">Pharma Co.</span>
                     </div>
                     <h2 className="text-4xl font-bold tracking-tighter text-zinc-900">Portfolio Reallocation Proposal</h2>
                     <div className="inline-block bg-zinc-100 px-3 py-1 rounded-full text-[10px] font-black text-zinc-500 uppercase tracking-widest">Confidential — Committee Review</div>
                   </div>
                   <div className="text-right">
                     <div className="text-[10px] font-black text-zinc-300 uppercase tracking-widest mb-1">Generated On</div>
                     <div className="text-lg font-bold font-mono text-zinc-900">27 April 2026</div>
                   </div>
                 </div>

                 <div className="grid grid-cols-3 gap-12 pb-12 border-b border-zinc-100">
                    <div className="space-y-2">
                      <div className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1">Proposed Shift</div>
                      <div className="text-4xl font-bold font-mono text-zinc-900 tracking-tighter">€40.0M</div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1">Replacement Delta</div>
                      <div className="text-4xl font-bold font-mono text-green-600 tracking-tighter">+0.26x</div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1">Model Accuracy</div>
                      <div className="text-4xl font-bold font-mono text-zinc-900 tracking-tighter">92%</div>
                    </div>
                 </div>

                 <div className="space-y-6">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Executive Protocol Summary</h4>
                    <p className="text-base text-zinc-600 leading-relaxed font-medium">
                       Proposed shifting €22M from CardioRise (Italy) and €18M from CardioRise (Spain) to accelerate the Nordic rollout of RareGenix (€28M) and scale OncoTarget-7 community outreach in Germany and France (€12M). This targeted maneuver restores the portfolio replacement ratio to 1.34x by fiscal year end.
                    </p>
                 </div>
               </div>

               <div className="bg-zinc-50 border-t border-zinc-100 p-10 flex justify-center">
                  <button className="flex items-center gap-4 bg-zinc-900 text-white px-10 py-5 rounded-[2rem] font-bold text-sm shadow-2xl shadow-zinc-900/20 hover:scale-[1.05] active:scale-95 transition-all group">
                    <Download className="w-6 h-6 text-accent group-hover:animate-bounce" />
                    Secure Submission to Committee
                  </button>
               </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
