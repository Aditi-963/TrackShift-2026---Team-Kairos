import React from 'react';
import { useRace } from '../context/RaceContext';

export const RaceHeader: React.FC = () => {
  const { raceState } = useRace();

  // Color mapping for tyre compounds
  const tyreColorMap = {
    SOFT: 'text-accent-red border-accent-red bg-accent-red/10',
    MEDIUM: 'text-strategy-caution border-strategy-caution bg-strategy-caution/10',
    HARD: 'text-text-primary border-text-primary bg-text-primary/10',
    INTER: 'text-cyan-400 border-cyan-400 bg-cyan-400/10',
    WET: 'text-blue-500 border-blue-500 bg-blue-500/10',
  };

  return (
    <div className="w-full bg-surface-panel/30 border-b border-surface-panel px-6 py-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 text-text-primary select-none">
      {/* 1. Track Context */}
      <div className="flex flex-col justify-center border-r border-surface-panel/40 pr-2">
        <span className="text-[10px] uppercase font-mono tracking-widest text-text-secondary">RACE / CIRCUIT</span>
        <span className="text-sm font-bold font-heading tracking-wide truncate">TRACKSHIFT GRAND PRIX</span>
      </div>

      {/* 2. Position */}
      <div className="flex flex-col justify-center border-r border-surface-panel/40 pr-2">
        <span className="text-[10px] uppercase font-mono tracking-widest text-text-secondary">POSITION</span>
        <span className="text-xl font-bold font-mono telemetry-num text-accent-red">
          P{raceState.position}
        </span>
      </div>

      {/* 3. Gap Ahead */}
      <div className="flex flex-col justify-center border-r border-surface-panel/40 pr-2">
        <span className="text-[10px] uppercase font-mono tracking-widest text-text-secondary">GAP AHEAD</span>
        <span className="text-lg font-bold font-mono telemetry-num text-text-primary">
          +{raceState.gapAhead.toFixed(2)}s
        </span>
      </div>

      {/* 4. Gap Behind */}
      <div className="flex flex-col justify-center border-r border-surface-panel/40 pr-2">
        <span className="text-[10px] uppercase font-mono tracking-widest text-text-secondary">GAP BEHIND</span>
        <span className="text-lg font-semibold font-mono telemetry-num text-text-secondary">
          +{raceState.gapBehind.toFixed(2)}s
        </span>
      </div>

      {/* 5. Tyre Info */}
      <div className="flex flex-col justify-center border-r border-surface-panel/40 pr-2">
        <span className="text-[10px] uppercase font-mono tracking-widest text-text-secondary">TYRE / AGE</span>
        <div className="flex items-center gap-2 mt-1">
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${tyreColorMap[raceState.tyreCompound] || ''}`}>
            {raceState.tyreCompound}
          </span>
          <span className="text-xs font-mono telemetry-num text-text-primary">
            {raceState.tyreAge} Laps
          </span>
        </div>
      </div>

      {/* 6. Battery / SOC */}
      <div className="flex flex-col justify-center border-r border-surface-panel/40 pr-2">
        <span className="text-[10px] uppercase font-mono tracking-widest text-text-secondary">ENERGY CORE SOC</span>
        <span className="text-lg font-bold font-mono telemetry-num text-strategy-safe">
          {raceState.energyRemaining.toFixed(2)} MJ <span className="text-xs font-normal text-text-secondary">({raceState.batteryPercentage}%)</span>
        </span>
      </div>

      {/* 7. DRS Status */}
      <div className="flex flex-col justify-center">
        <span className="text-[10px] uppercase font-mono tracking-widest text-text-secondary">DRS WINDOW</span>
        <span className={`text-xs font-bold font-mono tracking-wider mt-1 ${raceState.drsAvailable ? 'text-strategy-safe' : 'text-text-secondary'}`}>
          {raceState.drsAvailable ? '● AVAILABLE' : '○ LOCKED'}
        </span>
      </div>
    </div>
  );
};
