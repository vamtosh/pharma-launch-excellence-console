import React from 'react';
import { ChevronDown, Calendar } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="h-20 bg-canvas border-b border-zinc-200 flex items-center justify-between px-8 sticky top-0 z-10 ml-64">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 cursor-pointer group">
          <span className="text-base font-semibold text-zinc-900 tracking-tight">FY26 Q2 — Apr 2026</span>
          <ChevronDown className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900 transition-colors" />
        </div>
        <div className="h-6 w-px bg-zinc-200" />
        <div className="flex items-center gap-2 text-zinc-500">
          <Calendar className="w-4 h-4" />
          <span className="text-xs font-medium tracking-tight">Monday, April 27, 2026</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <div className="text-sm font-semibold text-zinc-900">Dr. Marcus Heinrich</div>
          <div className="text-[11px] text-zinc-500 font-medium">EMEA Launch Excellence</div>
        </div>
        <div className="w-12 h-12 rounded-full bg-zinc-200 border-4 border-white overflow-hidden shadow-sm flex items-center justify-center font-bold text-zinc-700">
          MH
        </div>
      </div>
    </header>
  );
};

export const KPIStrip: React.FC = () => {
  const kpis = [
    { label: 'LOE Exposed (24M)', value: '€1.84B', change: '+2.4%', status: 'warn' },
    { label: 'Replacement Ratio', value: '1.08x', target: '1.20x', status: 'neg' },
    { label: 'Avg 1st Year Uptake', value: '94%', target: '100%', status: 'pos' },
    { label: 'SG&A Efficiency', value: '€0.68', label2: 'per €1 incremental', status: 'pos' }
  ];

  return (
    <div className="flex gap-4 px-8 py-4 bg-canvas ml-64 overflow-x-auto no-scrollbar">
      {kpis.map((kpi, i) => (
        <div key={i} className="flex-1 min-w-[200px] bg-white border border-zinc-200 rounded-3xl p-5 shadow-sm hover:shadow-md transition-all">
          <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-400 mb-1 block">{kpi.label}</span>
          <div className="flex items-end justify-between">
            <span className="text-2xl font-bold font-mono text-zinc-900 leading-none">{kpi.value}</span>
            <div className="flex flex-col items-end">
              {kpi.change && (
                <span className="text-xs font-bold text-delta-warn">{kpi.change}</span>
              )}
              {kpi.target && (
                <span className="text-[10px] text-zinc-400 font-medium">Target: {kpi.target}</span>
              )}
              {kpi.label2 && (
                <span className="text-[10px] text-zinc-400 font-medium">{kpi.label2}</span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
