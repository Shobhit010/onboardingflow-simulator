
import React from 'react';
import { OnboardingScreen } from '../types';

interface ScreenRendererProps {
  screen: OnboardingScreen;
  onNext: () => void;
  onSkip?: () => void;
  onAction?: (action: string) => void;
}

const ScreenRenderer: React.FC<ScreenRendererProps> = ({ screen, onNext, onSkip, onAction }) => {
  return (
    <div className="h-full w-full flex flex-col justify-between relative bg-white animate-in fade-in slide-in-from-right-4 duration-300">
      {/* Background Image / Placeholder */}
      <div className="relative h-3/5 w-full bg-zinc-100 overflow-hidden">
        {screen.image ? (
          <img src={screen.image} alt={screen.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-12 text-zinc-300">
            <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
        
        {screen.canSkip && (
          <button 
            onClick={(e) => { e.stopPropagation(); onSkip?.(); }}
            className="absolute top-12 right-6 px-4 py-1.5 bg-black/20 backdrop-blur-md text-white rounded-full text-xs font-medium hover:bg-black/40 transition-colors z-10"
          >
            Skip
          </button>
        )}
      </div>

      {/* Content Area */}
      <div className="flex-1 px-8 py-10 flex flex-col justify-between">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 leading-tight mb-3">
            {screen.title}
          </h1>
          <p className="text-zinc-500 text-lg leading-relaxed">
            {screen.subtitle}
          </p>
        </div>

        <div className="space-y-3">
          <button 
            onClick={onNext}
            className="w-full py-4 bg-zinc-900 text-white rounded-2xl font-semibold text-base shadow-lg shadow-zinc-200 active:scale-[0.98] transition-all"
          >
            {screen.ctaText}
          </button>
          
          {screen.secondaryCtaText && (
            <button 
              onClick={() => onAction?.('secondary')}
              className="w-full py-3 bg-transparent text-zinc-500 rounded-xl font-medium text-sm hover:text-zinc-900 transition-colors"
            >
              {screen.secondaryCtaText}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScreenRenderer;
