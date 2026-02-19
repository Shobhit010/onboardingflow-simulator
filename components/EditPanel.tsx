
import React from 'react';
import { OnboardingScreen, ScreenType } from '../types';

interface EditPanelProps {
  screen: OnboardingScreen;
  onUpdate: (updates: Partial<OnboardingScreen>) => void;
}

const EditPanel: React.FC<EditPanelProps> = ({ screen, onUpdate }) => {
  return (
    <div className="p-6 bg-white border border-zinc-200 rounded-2xl shadow-sm space-y-4">
      <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/></svg>
        Edit Content
      </h3>

      <div className="space-y-3">
        <div>
          <label className="text-[10px] font-bold text-zinc-400 uppercase">Title</label>
          <input 
            type="text" 
            value={screen.title}
            onChange={(e) => onUpdate({ title: e.target.value })}
            className="w-full mt-1 px-3 py-2 bg-zinc-50 border border-zinc-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-200"
          />
        </div>

        <div>
          <label className="text-[10px] font-bold text-zinc-400 uppercase">Subtitle</label>
          <textarea 
            rows={3}
            value={screen.subtitle}
            onChange={(e) => onUpdate({ subtitle: e.target.value })}
            className="w-full mt-1 px-3 py-2 bg-zinc-50 border border-zinc-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-200 resize-none"
          />
        </div>

        <div>
          <label className="text-[10px] font-bold text-zinc-400 uppercase">Primary CTA</label>
          <input 
            type="text" 
            value={screen.ctaText}
            onChange={(e) => onUpdate({ ctaText: e.target.value })}
            className="w-full mt-1 px-3 py-2 bg-zinc-50 border border-zinc-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-200"
          />
        </div>

        <div className="flex items-center justify-between pt-2">
           <label className="text-xs font-medium text-zinc-600">User can skip this screen</label>
           <button 
             onClick={() => onUpdate({ canSkip: !screen.canSkip })}
             className={`w-10 h-5 rounded-full transition-colors relative ${screen.canSkip ? 'bg-zinc-900' : 'bg-zinc-200'}`}
           >
             <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${screen.canSkip ? 'left-6' : 'left-1'}`}></div>
           </button>
        </div>
      </div>
    </div>
  );
};

export default EditPanel;
