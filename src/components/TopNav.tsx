import React from 'react';
import { useRace } from '../context/RaceContext';

export const TopNav: React.FC = () => {
  const { raceState, latency, isDemoActive, resetDemo } = useRace();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-surface-panel bg-background-base/90 backdrop-blur-md px-6 py-3 flex justify-between items-center text-text-primary">
      {/* Brand Logo */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xl text-accent-red glow-text-red">⚡</span>
          <span className="font-heading font-bold text-lg tracking-wider text-text-primary">SURGE</span>
        </div>
        <div className="hidden lg:block h-4 w-px bg-surface-panel" />
        <span className="hidden lg:inline text-[10px] tracking-wider text-text-secondary uppercase">
          Strategic Utilisation & Risk-Guided Energy Engine
        </span>
      </div>

      {/* Center - Live Indicator */}
      <div className="flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${isDemoActive ? 'bg-strategy-safe' : 'bg-strategy-caution'} opacity-75`}></span>
          <span className={`relative inline-flex rounded-full h-2 w-2 ${isDemoActive ? 'bg-strategy-safe' : 'bg-strategy-caution'}`}></span>
        </span>
        <span className="text-xs font-mono font-bold tracking-widest text-text-primary uppercase">
          {isDemoActive ? 'LIVE STRATEGY FEED' : 'SIMULATION PAUSED'}
        </span>
      </div>

      {/* Right - System Metrics */}
      <div className="flex items-center gap-6 text-xs font-mono text-text-secondary">
        <div className="hidden md:flex items-center gap-2">
          <span className="text-text-secondary font-semibold uppercase">LINK:</span>
          <span className="text-strategy-safe font-bold uppercase">WS CONNECTED</span>
        </div>

        <div className="hidden md:flex items-center gap-2">
          <span className="text-text-secondary font-semibold uppercase">LATENCY:</span>
          <span className="text-text-primary telemetry-num">{latency}ms</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-text-secondary font-semibold uppercase">LAP:</span>
          <span className="text-text-primary telemetry-num font-bold">
            {raceState.lap} / {raceState.totalLaps}
          </span>
        </div>

        <button
          onClick={resetDemo}
          className="px-3 py-1 bg-surface-panel hover:bg-accent-red hover:text-text-primary transition-colors text-text-primary text-[10px] tracking-widest uppercase border border-surface-panel hover:border-accent-red cursor-pointer"
        >
          Reset Engine
        </button>
      </div>
    </header>
  );
};
