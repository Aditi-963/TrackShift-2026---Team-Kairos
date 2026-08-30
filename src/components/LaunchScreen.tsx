import React from 'react';

interface LaunchScreenProps {
  onEnter: () => void;
}

export const LaunchScreen: React.FC<LaunchScreenProps> = ({ onEnter }) => {
  return (
    <div className="min-h-screen bg-background-base bg-grid-pattern flex flex-col items-center justify-between p-8 text-text-primary overflow-hidden relative scanline">
      {/* Background glowing particles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent-red/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Top row - hackathon context */}
      <div className="w-full max-w-5xl flex justify-between items-center text-xs tracking-widest text-text-secondary uppercase">
        <div>TRACKSHIFT INNOVATION CHALLENGE 2026</div>
        <div className="telemetry-num">v0.1.0-STABLE</div>
      </div>

      {/* Middle row - Main brand logo & enter CTA */}
      <div className="flex flex-col items-center text-center max-w-2xl my-auto">
        <div className="flex items-center gap-3 mb-6 relative">
          <span className="text-6xl text-accent-red animate-pulse-slow glow-text-red">⚡</span>
          <h1 className="text-7xl font-bold font-heading tracking-tighter text-text-primary">
            SURGE
          </h1>
        </div>

        <p className="text-sm font-semibold tracking-[0.25em] text-accent-red uppercase mb-4">
          Strategic Utilisation & Risk-Guided Energy Engine
        </p>

        <p className="text-sm text-text-secondary font-mono leading-relaxed mb-10 max-w-lg">
          AI-powered real-time motorsport race strategy decision system. Optimising the energy-vs-overtake threshold under regulatory compliance constraints.
        </p>

        <button
          onClick={onEnter}
          className="relative px-8 py-4 bg-transparent border border-accent-red text-text-primary font-mono text-sm tracking-widest uppercase hover:bg-accent-red hover:text-text-primary transition-all duration-300 cursor-pointer shadow-lg hover:shadow-accent-red/20 group overflow-hidden"
        >
          {/* Inner slide-in effect */}
          <span className="absolute inset-0 w-full h-full bg-accent-red transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out -z-10" />
          [ Enter Command Center ]
        </button>
      </div>

      {/* Bottom row - Team Kairos details */}
      <div className="w-full max-w-5xl flex flex-col md:flex-row justify-between items-center text-xs font-mono text-text-secondary border-t border-surface-panel pt-6 gap-4">
        <div>DEVELOPED BY TEAM KAIROS (EVOLUTION OF AEGIS MVP)</div>
        <div className="text-center md:text-right">
          STATUS: <span className="text-strategy-safe font-semibold">DECISION ENGINE NOMINAL</span>
        </div>
      </div>
    </div>
  );
};
