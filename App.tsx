
import React, { useState, useEffect, useCallback, useRef } from 'react';
import Sidebar from './components/Sidebar';
import DeviceFrame from './components/DeviceFrame';
import ScreenRenderer from './components/ScreenRenderer';
import SimulationInsights from './components/SimulationInsights';
import EditPanel from './components/EditPanel';
import { OnboardingScreen, ScreenType, SimulationLog, UserPersona, AICritique } from './types';
import { INITIAL_SCREENS } from './constants';
import { GoogleGenAI, Type } from "@google/genai";

const App: React.FC = () => {
  const [screens, setScreens] = useState<OnboardingScreen[]>(INITIAL_SCREENS);
  const [activeIndex, setActiveIndex] = useState(0);
  const [logs, setLogs] = useState<SimulationLog[]>([]);
  const [showInsights, setShowInsights] = useState(true);
  const [selectedPersona, setSelectedPersona] = useState<UserPersona>(UserPersona.CURIOUS);
  const [isSimulatorRunning, setIsSimulatorRunning] = useState(true);
  const [critique, setCritique] = useState<AICritique | null>(null);
  const [isLoadingCritique, setIsLoadingCritique] = useState(false);
  
  const screenStartTime = useRef<number>(Date.now());

  // Function to run AI critique
  const runAICritique = async () => {
    setIsLoadingCritique(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Review this mobile app onboarding flow for a "${selectedPersona}" persona. 
        Flow JSON: ${JSON.stringify(screens)}. 
        Provide a numeric score (0-100), a short summary, and specific improvements.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.NUMBER },
              summary: { type: Type.STRING },
              improvements: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING } 
              }
            },
            required: ["score", "summary", "improvements"]
          }
        }
      });
      
      const result = JSON.parse(response.text);
      setCritique(result);
    } catch (error) {
      console.error("Critique failed:", error);
    } finally {
      setIsLoadingCritique(false);
    }
  };

  const handleNext = useCallback(() => {
    const duration = (Date.now() - screenStartTime.current) / 1000;
    const log: SimulationLog = {
      timestamp: Date.now(),
      screenId: screens[activeIndex].id,
      action: 'next',
      duration
    };
    setLogs(prev => [...prev, log]);

    if (activeIndex < screens.length - 1) {
      setActiveIndex(prev => prev + 1);
    } else {
      setIsSimulatorRunning(false);
    }
  }, [activeIndex, screens]);

  const handleSkip = useCallback(() => {
    const duration = (Date.now() - screenStartTime.current) / 1000;
    const log: SimulationLog = {
      timestamp: Date.now(),
      screenId: screens[activeIndex].id,
      action: 'skip',
      duration
    };
    setLogs(prev => [...prev, log]);

    if (activeIndex < screens.length - 1) {
      setActiveIndex(prev => prev + 1);
    } else {
      setIsSimulatorRunning(false);
    }
  }, [activeIndex, screens]);

  const resetSimulator = () => {
    setActiveIndex(0);
    setIsSimulatorRunning(true);
    setLogs([]);
    screenStartTime.current = Date.now();
  };

  const addScreen = (type: ScreenType) => {
    const titles = {
      welcome: "Welcome to App",
      feature: "Powerful Analytics",
      permission: "Enable Notifications",
      auth: "Create Account",
      paywall: "Unlock Premium",
      'empty-state': "No Data Yet"
    };

    const newScreen: OnboardingScreen = {
      id: `s-${Date.now()}`,
      type,
      title: titles[type] || 'Untitled Screen',
      subtitle: 'This is where you explain the core value proposition of this step.',
      ctaText: type === 'auth' ? 'Sign Up' : type === 'paywall' ? 'Subscribe' : 'Continue',
      image: `https://picsum.photos/seed/${Math.random()}/800/1200`,
      canSkip: type === 'feature'
    };
    setScreens(prev => [...prev, newScreen]);
    setActiveIndex(screens.length);
  };

  const updateScreen = (updates: Partial<OnboardingScreen>) => {
    setScreens(prev => prev.map((s, idx) => idx === activeIndex ? { ...s, ...updates } : s));
  };

  const deleteScreen = (id: string) => {
    if (screens.length <= 1) return;
    setScreens(prev => prev.filter(s => s.id !== id));
    setActiveIndex(prev => Math.max(0, prev - 1));
  };

  const moveScreen = (index: number, direction: 'up' | 'down') => {
    const newScreens = [...screens];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= screens.length) return;
    
    [newScreens[index], newScreens[targetIdx]] = [newScreens[targetIdx], newScreens[index]];
    setScreens(newScreens);
    setActiveIndex(targetIdx);
  };

  useEffect(() => {
    screenStartTime.current = Date.now();
  }, [activeIndex]);

  return (
    <div className="flex h-screen w-full bg-zinc-50 overflow-hidden font-sans">
      <Sidebar 
        screens={screens} 
        activeScreenIndex={activeIndex} 
        onSelectScreen={(idx) => {
          setActiveIndex(idx);
          setIsSimulatorRunning(true);
        }}
        onAddScreen={addScreen}
        onDeleteScreen={deleteScreen}
        onMoveScreen={moveScreen}
      />

      <main className="flex-1 relative flex flex-col min-w-0">
        <header className="h-16 border-b border-zinc-200 bg-white px-8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-6">
             <div>
                <h2 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Project</h2>
                <p className="text-sm font-semibold truncate max-w-[200px]">Onboarding V2 Optimization</p>
             </div>
             <div className="h-6 w-px bg-zinc-100"></div>
             <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-bold text-zinc-400">Target Persona:</span>
                <select 
                  value={selectedPersona}
                  onChange={(e) => setSelectedPersona(e.target.value as UserPersona)}
                  className="text-xs font-bold bg-zinc-50 border-zinc-100 border rounded-lg px-3 py-1.5 outline-none cursor-pointer hover:border-zinc-300 transition-colors"
                >
                  <option value={UserPersona.CURIOUS}>{UserPersona.CURIOUS}</option>
                  <option value={UserPersona.IMPATIENT}>{UserPersona.IMPATIENT}</option>
                  <option value={UserPersona.SKEPTICAL}>{UserPersona.SKEPTICAL}</option>
                </select>
             </div>
          </div>

          <div className="flex items-center gap-3">
             <button 
                onClick={resetSimulator}
                className="px-4 py-2 bg-zinc-900 text-white rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-zinc-800 transition-all shadow-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/></svg>
                Run Simulation
              </button>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden p-8 gap-10 items-center justify-center relative">
          
          <div className="flex-1 max-w-sm hidden xl:block space-y-6">
            <h1 className="text-4xl font-bold text-zinc-900 tracking-tight leading-[1.1] mb-8">
              Engineer <br/>
              The Perfect <br/>
              <span className="text-zinc-300">Entrance.</span>
            </h1>
            
            <EditPanel 
              screen={screens[activeIndex]} 
              onUpdate={updateScreen} 
            />

            <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl">
              <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1">Expert Tip</p>
              <p className="text-xs text-indigo-700 leading-relaxed font-medium">
                {selectedPersona === UserPersona.IMPATIENT 
                  ? "Shorten subtitles to < 10 words for this persona. They drop off if cognitive load is too high."
                  : "Curious learners appreciate details. Use this screen to explain exactly HOW the feature works."}
              </p>
            </div>
          </div>

          <div className="relative flex-shrink-0 z-10">
            <DeviceFrame>
              {isSimulatorRunning && screens.length > 0 ? (
                <ScreenRenderer 
                  screen={screens[activeIndex]} 
                  onNext={handleNext} 
                  onSkip={handleSkip}
                />
              ) : (
                <div className="h-full w-full flex flex-col items-center justify-center p-12 text-center bg-zinc-50 animate-in fade-in zoom-in-95">
                  <div className="w-16 h-16 bg-zinc-900 text-white rounded-2xl flex items-center justify-center mb-6 shadow-xl">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <h2 className="text-2xl font-bold text-zinc-900 mb-2">Flow Finished</h2>
                  <p className="text-zinc-500 text-sm mb-8 px-4">See how the user interacted with your sequence in the insights panel.</p>
                  <button 
                    onClick={resetSimulator}
                    className="w-full py-4 bg-zinc-900 text-white rounded-2xl font-bold shadow-lg shadow-zinc-200 active:scale-[0.98] transition-all"
                  >
                    Reset & Edit
                  </button>
                </div>
              )}
            </DeviceFrame>
          </div>

          <div className="w-80 hidden lg:block shrink-0">
             <SimulationInsights 
               logs={logs} 
               active={showInsights} 
               critique={critique}
               loadingCritique={isLoadingCritique}
               onRunCritique={runAICritique}
             />
          </div>
        </div>

        <footer className="h-20 border-t border-zinc-200 bg-white px-8 flex items-center gap-8 shrink-0">
           <div className="flex items-center gap-3">
              <button 
                onClick={() => setIsSimulatorRunning(!isSimulatorRunning)}
                className="w-10 h-10 bg-zinc-900 text-white rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-all"
              >
                {isSimulatorRunning ? (
                   <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/></svg>
                ) : (
                   <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                )}
              </button>
           </div>

           <div className="flex-1 flex flex-col gap-1.5">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                <span>{screens[0]?.title}</span>
                <span className="text-zinc-900">Step {activeIndex + 1} of {screens.length}</span>
                <span>Finish</span>
              </div>
              <div className="relative w-full h-2 bg-zinc-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-zinc-900 rounded-full transition-all duration-500 ease-out" 
                  style={{ width: `${((activeIndex + 1) / screens.length) * 100}%` }}
                ></div>
              </div>
           </div>

           <div className="flex items-center gap-6">
              <div className="flex flex-col text-right">
                <span className="text-[10px] font-bold text-zinc-400 uppercase">Status</span>
                <span className="text-xs font-bold text-green-500 uppercase tracking-tighter">Draft Live</span>
              </div>
              <div className="h-8 w-px bg-zinc-100"></div>
              <button 
                className="p-2 text-zinc-400 hover:text-zinc-900"
                onClick={() => setShowInsights(!showInsights)}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
           </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
