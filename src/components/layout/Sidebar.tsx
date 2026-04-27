import React from 'react';
import { 
  History, 
  BarChart3, 
  Users, 
  Zap, 
  Search, 
  FlaskConical,
  LogOut
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

const NAV_ITEMS = [
  { id: 'horizon', label: 'Portfolio Horizon', icon: History },
  { id: 'ratio', label: 'Replacement Ratio', icon: BarChart3 },
  { id: 'cohorts', label: 'Launch Cohorts', icon: Users },
  { id: 'efficiency', label: 'SG&A Efficiency', icon: Zap },
  { id: 'friction', label: 'Market Access Friction', icon: Search },
  { id: 'lab', label: 'Reallocation Lab', icon: FlaskConical },
];

export const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange }) => {
  return (
    <div className="w-64 h-screen bg-white border-r border-zinc-200 flex flex-col fixed left-0 top-0 z-20">
      <div className="p-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center text-white font-bold text-xl uppercase">
            P
          </div>
          <h1 className="text-xl font-semibold tracking-tight text-zinc-900">PharmaCo</h1>
        </div>
      </div>
      
      <nav className="flex-1 px-4 py-4 space-y-2">
        {NAV_ITEMS.map((item) => (
          <button
            id={`nav-${item.id}`}
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-2xl transition-all",
              activeView === item.id
                ? "bg-zinc-900 text-white shadow-lg"
                : "text-zinc-500 hover:bg-zinc-100"
            )}
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-zinc-100">
        <button className="flex items-center gap-2 text-xs text-zinc-400 hover:text-zinc-900 transition-colors">
          <LogOut className="w-3 h-3" />
          Sign Out
        </button>
      </div>
    </div>
  );
};
