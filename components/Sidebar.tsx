
import React from 'react';
import { OnboardingScreen, ScreenType } from '../types';

interface SidebarProps {
  screens: OnboardingScreen[];
  activeScreenIndex: number;
  onSelectScreen: (index: number) => void;
  onAddScreen: (type: ScreenType) => void;
  onDeleteScreen: (id: string) => void;
  onMoveScreen: (index: number, direction: 'up' | 'down') => void;
}

const Sidebar: React.FC<SidebarProps> = ({ screens, activeScreenIndex, onSelectScreen, onAddScreen, onDeleteScreen, onMoveScreen }) => {
  const PATTERNS: { type: ScreenType; label: string; icon: string }[] = [
    { type: 'welcome', label: 'Welcome Screen', icon: '👋' },
    { type: 'feature', label: 'Feature Highlight', icon: '✨' },
    { type: 'permission', label: 'Permission Request', icon: '🔒' },
    { type: 'auth', label: 'Sign-up / Login', icon: '👤' },
    { type: 'paywall', label: 'Paywall', icon: '💎' },
  ];

  return (
    <aside className="w-80 h-full border-r border-zinc-200 flex flex-col bg-white shrink-0">
      {/* Header */}
      <div className="p-6 border-b border-zinc-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center text-white font-bold text-xs italic">
            OF
          </div>
          <h1 className="text-sm font-bold tracking-tight">ONBOARDINGFLOW</h1>
        </div>
        
        <div className="space-y-1">
          <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Add Library Pattern</p>
          <div className="grid grid-cols-1 gap-1 pt-2">
            {PATTERNS.map(p => (
              <button 
                key={p.type}
                onClick={() => onAddScreen(p.type)}
                className="w-full text-left p-3 hover:bg-zinc-50 rounded-xl flex items-center gap-3 text-sm font-medium transition-colors border border-transparent hover:border-zinc-100"
              >
                <span className="text-lg">{p.icon}</span>
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Flow List */}
      <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
        <div className="flex justify-between items-center mb-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Sequence</p>
          <span className="text-[10px] bg-zinc-100 px-2 py-0.5 rounded-full text-zinc-500 font-bold">{screens.length} Screens</span>
        </div>
        
        <div className="space-y-2">
          {screens.map((screen, idx) => (
            <div 
              key={screen.id}
              onClick={() => onSelectScreen(idx)}
              className={`group flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all border ${activeScreenIndex === idx ? 'bg-zinc-900 border-zinc-900 text-white shadow-md' : 'bg-white border-zinc-100 hover:border-zinc-300 text-zinc-600'}`}
            >
              <div className="flex flex-col gap-1 items-center opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  disabled={idx === 0}
                  onClick={(e) => { e.stopPropagation(); onMoveScreen(idx, 'up'); }}
                  className="hover:text-blue-400 disabled:opacity-0"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 15l7-7 7 7" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
                <button 
                  disabled={idx === screens.length - 1}
                  onClick={(e) => { e.stopPropagation(); onMoveScreen(idx, 'down'); }}
                  className="hover:text-blue-400 disabled:opacity-0"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
              </div>

              <div className="flex-1 overflow-hidden">
                <p className="text-xs font-semibold truncate">{screen.title}</p>
                <p className={`text-[10px] uppercase tracking-tighter ${activeScreenIndex === idx ? 'text-zinc-400' : 'text-zinc-400'}`}>{screen.type}</p>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); onDeleteScreen(screen.id); }}
                className={`opacity-0 group-hover:opacity-100 p-1 rounded-md transition-opacity ${activeScreenIndex === idx ? 'hover:bg-white/20' : 'hover:bg-red-50 text-red-400'}`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="p-6 border-t border-zinc-100 bg-zinc-50/50">
        <button className="w-full py-2.5 bg-white border border-zinc-200 hover:border-zinc-900 text-zinc-900 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/></svg>
          Export Proto
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
