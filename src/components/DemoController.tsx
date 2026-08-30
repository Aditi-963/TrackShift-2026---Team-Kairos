import React from 'react';
import { useRace } from '../context/RaceContext';

export const DemoController: React.FC = () => {
  const { demoPhase, startDemo, stopDemo, resetDemo, isDemoActive } = useRace();

  // Helper to map phases to step numbers and readable titles
  const getPhaseStep = () => {
    switch (demoPhase) {
      case 'LAUNCH':
        return { step: 0, title: 'Standby / Pre-race' };
      case 'HOLD_NORMAL':
        return { step: 1, title: 'PHASE 1: Pacing & Conserving Energy (HOLD)' };
      case 'CLOSING_GAP':
        return { step: 2, title: 'PHASE 2: Gap Closes Under Threshold (DRS ARMED)' };
      case 'RUNNING_SIMULATION':
        return { step: 3, title: 'PHASE 3: Strategy Rollouts Validation (MCTS)...' };
      case 'ATTACK_DETECTED':
        return { step: 4, title: 'PHASE 4: Overtake Window Confirmed (ATTACK READY)' };
      case 'EXECUTE_PRESSED':
      case 'DEPLOYING':
        return { step: 5, title: 'PHASE 5: Boost Payload Deploying (2.1 MJ)' };
      case 'OVERTAKE_SUCCESSFUL':
        return { step: 6, title: 'PHASE 6: Overtake Complete (P4 -> P3)' };
      case 'COOLDOWN':
        return { step: 7, title: 'PHASE 7: Recalculated Cooldown (HOLD)' };
      default:
        return { step: 1, title: 'Live Session' };
    }
  };

  const currentInfo = getPhaseStep();

  return (
    <div className="w-full bg-surface-panel/50 border border-accent-red/20 px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4 text-text-primary select-none rounded">
      
      {/* Left side - Phase description */}
      <div className="text-left font-mono">
        <div className="text-[10px] text-accent-red font-bold uppercase tracking-widest">
          DEMO ENGINE SEQUENCE MANAGER
        </div>
        <div className="text-sm font-bold mt-1 flex items-center gap-2">
          {isDemoActive && (
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-red opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-red"></span>
            </span>
          )}
          {currentInfo.title}
        </div>
      </div>

      {/* Center - Visual progress bar dots */}
      <div className="hidden xl:flex items-center gap-3 font-mono text-[9px] text-text-secondary">
        {[1, 2, 3, 4, 5].map((stepNum) => {
          let dotClass = 'bg-surface-panel text-text-secondary border-surface-panel';
          if (currentInfo.step === stepNum) {
            dotClass = 'bg-accent-red text-text-primary border-accent-red font-bold animate-pulse';
          } else if (currentInfo.step > stepNum) {
            dotClass = 'bg-strategy-safe text-text-primary border-strategy-safe';
          }

          return (
            <div key={stepNum} className="flex items-center gap-2">
              <span className={`w-5 h-5 flex items-center justify-center rounded-full border text-[9px] ${dotClass}`}>
                {stepNum}
              </span>
              {stepNum < 5 && <span className="h-[1px] w-4 bg-surface-panel" />}
            </div>
          );
        })}
      </div>

      {/* Right side - Controls */}
      <div className="flex items-center gap-3 font-mono">
        {!isDemoActive ? (
          <button
            onClick={startDemo}
            className="px-5 py-2.5 bg-accent-red hover:bg-transparent text-text-primary hover:text-accent-red font-bold text-xs tracking-wider uppercase border border-accent-red transition-all duration-300 cursor-pointer shadow-lg shadow-accent-red/20 active:translate-y-[1px]"
          >
            ▶ Start Live Demo
          </button>
        ) : (
          <button
            onClick={stopDemo}
            className="px-5 py-2.5 bg-transparent border border-strategy-caution text-strategy-caution hover:bg-strategy-caution hover:text-text-primary font-bold text-xs tracking-wider uppercase transition-colors cursor-pointer"
          >
            ❚❚ Pause Demo
          </button>
        )}

        <button
          onClick={resetDemo}
          className="px-4 py-2.5 bg-surface-panel hover:bg-surface-panel/85 text-text-secondary hover:text-text-primary font-semibold text-xs tracking-wider uppercase border border-surface-panel/40 transition-colors cursor-pointer"
        >
          Reset
        </button>
      </div>
    </div>
  );
};
