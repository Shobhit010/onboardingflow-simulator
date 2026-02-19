
import React from 'react';
import { SimulationLog, AICritique } from '../types';

interface SimulationInsightsProps {
  logs: SimulationLog[];
  active: boolean;
  critique: AICritique | null;
  loadingCritique: boolean;
  onRunCritique: () => void;
}

const SimulationInsights: React.FC<SimulationInsightsProps> = ({ logs, active, critique, loadingCritique, onRunCritique }) => {
  if (!active) return null;

  const skipCount = logs.filter(l => l.action === 'skip').length;
  const avgDuration = logs.length > 0 
    ? (logs.reduce((acc, l) => acc + l.duration, 0) / logs.length).toFixed(1)
    : 0;

  // Visual friction logic
  const frictionScore = Math.min(100, (skipCount * 25) + (parseFloat(avgDuration as string) > 10 ? 20 : 0));

  return (
    <div className="p-6 bg-white/80 backdrop-blur-xl border border-zinc-200 rounded-2xl shadow-sm space-y-6">
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-4 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          Simulation Metrics
        </h3>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-zinc-50 rounded-xl">
            <p className="text-xs text-zinc-400 mb-1">Avg. Time</p>
            <p className="text-2xl font-semibold text-zinc-900">{avgDuration}s</p>
          </div>
          <div className="p-4 bg-zinc-50 rounded-xl">
            <p className="text-xs text-zinc-400 mb-1">Skips</p>
            <p className="text-2xl font-semibold text-zinc-900">{skipCount}</p>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex justify-between items-center mb-2">
            <p className="text-xs font-medium text-zinc-600">Flow Friction</p>
            <span className={`text-xs font-bold ${frictionScore > 60 ? 'text-red-500' : frictionScore > 30 ? 'text-orange-500' : 'text-green-500'}`}>
              {frictionScore > 60 ? 'High' : frictionScore > 30 ? 'Medium' : 'Low'}
            </span>
          </div>
          <div className="w-full h-1.5 bg-zinc-100 rounded-full overflow-hidden">
            <div className={`h-full transition-all duration-500 rounded-full ${frictionScore > 60 ? 'bg-red-500' : frictionScore > 30 ? 'bg-orange-500' : 'bg-green-500'}`} style={{ width: `${frictionScore}%` }}></div>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-zinc-100">
        <div className="flex justify-between items-center mb-4">
           <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">AI Product Review</h3>
           <button 
             onClick={onRunCritique}
             disabled={loadingCritique}
             className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 disabled:opacity-50"
           >
             {loadingCritique ? 'Reviewing...' : 'Refresh Review'}
           </button>
        </div>

        {critique ? (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-zinc-900">{critique.score}</span>
              <span className="text-xs text-zinc-400">/ 100 UX Score</span>
            </div>
            <p className="text-[11px] text-zinc-500 leading-relaxed italic">
              "{critique.summary}"
            </p>
            <ul className="space-y-2">
              {critique.improvements.slice(0, 2).map((imp, i) => (
                <li key={i} className="flex gap-2 text-[10px] text-zinc-600 font-medium">
                  <span className="text-indigo-500 text-xs">●</span>
                  {imp}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="py-8 flex flex-col items-center justify-center text-center space-y-3">
            <div className="w-10 h-10 bg-zinc-50 rounded-full flex items-center justify-center">
               <svg className="w-5 h-5 text-zinc-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <p className="text-[10px] text-zinc-400 px-4">Run an AI critique to identify drop-off points in your current flow.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SimulationInsights;
