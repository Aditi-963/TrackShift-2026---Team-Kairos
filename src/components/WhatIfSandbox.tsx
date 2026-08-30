import React from 'react';
import { useRace } from '../context/RaceContext';

export const WhatIfSandbox: React.FC = () => {
  const {
    isSandbox,
    sandboxInputs,
    toggleSandbox,
    updateSandboxInputs,
    recommendation,
  } = useRace();

  const handleSliderChange = (key: keyof typeof sandboxInputs, val: number) => {
    updateSandboxInputs({ [key]: val });
  };

  const handleToggleDrs = () => {
    updateSandboxInputs({ drs: !sandboxInputs.drs });
  };

  // Explanation strings for sandbox recommendations
  const getSandboxExplanation = () => {
    if (sandboxInputs.energy < 4.0) {
      return 'Energy reserve core is critically depleted (< 4.0 MJ). Strategy forced to RECOVER state.';
    }
    if (sandboxInputs.gap >= 1.5) {
      return `Gap to car ahead (${sandboxInputs.gap.toFixed(2)}s) is outside optimal overtake range. Strategy holding energy.`;
    }
    if (!sandboxInputs.drs) {
      return 'DRS is locked. Speed delta is insufficient to commit energy payload. Recommendation: HOLD.';
    }
    if (sandboxInputs.tyreDegradation >= 50) {
      return 'Tyre degradation exceeds thermal grip parameters. Strategy holding to avoid flatspots.';
    }
    return 'Conditions nominal. Strategy recommendation: COMMIT TO ATTACK.';
  };

  const recColorClass = recommendation.action === 'ATTACK' 
    ? 'text-accent-red glow-text-red' 
    : recommendation.action === 'RECOVER' 
    ? 'text-strategy-caution glow-text-amber' 
    : 'text-strategy-safe glow-text-green';

  return (
    <div className="w-full bg-surface-panel/40 border border-surface-panel p-6 flex flex-col justify-between select-none h-full">
      <div>
        {/* Header with Switch */}
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-xs uppercase font-mono tracking-widest text-text-primary">
              WHAT-IF SANDBOX
            </h3>
            <p className="text-[10px] text-text-secondary font-mono">
              MANUAL TACTICAL SIMULATOR LAYER
            </p>
          </div>
          {/* Toggle Switch */}
          <button
            onClick={() => toggleSandbox(!isSandbox)}
            className={`px-3 py-1 font-mono text-[10px] tracking-wider uppercase border transition-colors cursor-pointer ${
              isSandbox
                ? 'bg-accent-red/20 text-accent-red border-accent-red/60'
                : 'bg-surface-panel text-text-secondary border-surface-panel/60 hover:text-text-primary'
            }`}
          >
            {isSandbox ? '● OVERRIDE ACTIVE' : '○ ACTIVATE'}
          </button>
        </div>

        {/* Sliders Container */}
        <div className={`space-y-4 ${isSandbox ? 'opacity-100' : 'opacity-40 pointer-events-none transition-opacity duration-300'}`}>
          
          {/* Slider 1: Energy */}
          <div className="text-left font-mono">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-text-secondary">ENERGY CORE SOC</span>
              <span className="text-text-primary font-bold telemetry-num">{sandboxInputs.energy.toFixed(1)} MJ</span>
            </div>
            <input
              type="range"
              min="0.0"
              max="10.0"
              step="0.1"
              value={sandboxInputs.energy}
              onChange={(e) => handleSliderChange('energy', parseFloat(e.target.value))}
              className="w-full h-1 bg-surface-panel rounded-lg appearance-none cursor-pointer accent-accent-red"
            />
          </div>

          {/* Slider 2: Gap */}
          <div className="text-left font-mono">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-text-secondary">GAP TO LEADER</span>
              <span className="text-text-primary font-bold telemetry-num">{sandboxInputs.gap.toFixed(2)}s</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="5.0"
              step="0.05"
              value={sandboxInputs.gap}
              onChange={(e) => handleSliderChange('gap', parseFloat(e.target.value))}
              className="w-full h-1 bg-surface-panel rounded-lg appearance-none cursor-pointer accent-accent-red"
            />
          </div>

          {/* Slider 3: Tyres */}
          <div className="text-left font-mono">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-text-secondary">TYRE DEGRADATION</span>
              <span className="text-text-primary font-bold telemetry-num">{sandboxInputs.tyreDegradation}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={sandboxInputs.tyreDegradation}
              onChange={(e) => handleSliderChange('tyreDegradation', parseInt(e.target.value))}
              className="w-full h-1 bg-surface-panel rounded-lg appearance-none cursor-pointer accent-accent-red"
            />
          </div>

          {/* Slider 4: Laps remaining */}
          <div className="text-left font-mono">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-text-secondary">LAPS REMAINING</span>
              <span className="text-text-primary font-bold telemetry-num">{sandboxInputs.lapsRemaining}</span>
            </div>
            <input
              type="range"
              min="1"
              max="57"
              step="1"
              value={sandboxInputs.lapsRemaining}
              onChange={(e) => handleSliderChange('lapsRemaining', parseInt(e.target.value))}
              className="w-full h-1 bg-surface-panel rounded-lg appearance-none cursor-pointer accent-accent-red"
            />
          </div>

          {/* DRS Toggle Slider */}
          <div className="flex justify-between items-center text-xs font-mono pt-2">
            <span className="text-text-secondary">DRS ACTIVE</span>
            <button
              onClick={handleToggleDrs}
              className={`px-3 py-1 text-[10px] font-bold border rounded transition-colors cursor-pointer ${
                sandboxInputs.drs
                  ? 'bg-strategy-safe/20 text-strategy-safe border-strategy-safe/40'
                  : 'bg-surface-panel text-text-secondary border-surface-panel/40'
              }`}
            >
              {sandboxInputs.drs ? 'ARMED' : 'LOCKED'}
            </button>
          </div>

        </div>
      </div>

      {/* Result indicator */}
      <div className="mt-6 border-t border-surface-panel/40 pt-4 h-16 flex flex-col justify-center text-xs font-mono text-left">
        {isSandbox ? (
          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] text-text-secondary">PROJECTED CALL:</span>
              <span className={`font-bold tracking-wide ${recColorClass}`}>
                {recommendation.action}
              </span>
            </div>
            <p className="text-[10px] text-text-secondary leading-tight truncate">
              {getSandboxExplanation()}
            </p>
          </div>
        ) : (
          <div className="text-text-secondary text-[10px] italic text-center">
            Activate Sandbox to manually test alternative telemetry scenarios.
          </div>
        )}
      </div>
    </div>
  );
};
