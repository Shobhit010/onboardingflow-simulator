
import React from 'react';

interface DeviceFrameProps {
  children: React.ReactNode;
}

const DeviceFrame: React.FC<DeviceFrameProps> = ({ children }) => {
  return (
    <div className="relative mx-auto border-[8px] border-zinc-900 rounded-[3rem] shadow-2xl bg-black overflow-hidden" style={{ width: '375px', height: '812px' }}>
      {/* Dynamic Island / Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-7 bg-zinc-900 rounded-b-2xl z-50"></div>
      
      {/* Screen Content */}
      <div className="relative w-full h-full bg-white overflow-hidden flex flex-col">
        {children}
      </div>

      {/* Bottom Home Indicator */}
      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-zinc-300 rounded-full mb-1"></div>
    </div>
  );
};

export default DeviceFrame;
