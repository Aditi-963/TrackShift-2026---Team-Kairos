import React from 'react';
import { useRace } from '../context/RaceContext';

interface Branch {
  id: string;
  title: string;
  energy: string;
  probability: string;
  gain: string;
  finish: string;
  risk: string;
  action: 'ATTACK' | 'HOLD' | 'RECOVER';
  color: string;
  borderGlow: string;
  bgGlow: string;
}

export const StrategyBranches: React.FC = () => {
  const { recommendation } = useRace();
  const currentAction = recommendation.action;

  const branches: Branch[] = [
    {
      id: 'attack',
      title: 'ATTACK NOW (HIGH DEPLOY)',
      energy: '5.7 MJ (Deficit)',
      probability: '71%',
      gain: '+0.62s / lap',
      finish: 'P3.2 (Podium)',
      risk: '4.0% (Medium)',
      action: 'ATTACK',
      color: 'text-accent-red',
      borderGlow: 'border-accent-red border-inset-red',
      bgGlow: 'bg-accent-red/5',
    },
    {
      id: 'hold',
      title: 'HOLD POSITION (PACING)',
      energy: '7.8 MJ (Stable)',
      probability: '38%',
      gain: '+0.11s / lap',
      finish: 'P4.0 (Nominal)',
      risk: '1.0% (Low)',
      action: 'HOLD',
      color: 'text-strategy-safe',
      borderGlow: 'border-strategy-safe border-inset-green',
      bgGlow: 'bg-strategy-safe/5',
    },
    {
      id: 'recover',
      title: 'RECOVER ENERGY (HARVEST)',
      energy: '8.7 MJ (Surplus)',
      probability: '18%',
      gain: '-0.05s / lap',
      finish: 'P4.3 (Defensive)',
      risk: '0.5% (Very Low)',
      action: 'RECOVER',
      color: 'text-strategy-caution',
      borderGlow: 'border-strategy-caution border-inset-amber',
      bgGlow: 'bg-strategy-caution/5',
    },
  ];

  return (
    <div className="w-full bg-surface-panel/40 border border-surface-panel p-6 flex flex-col justify-between select-none h-full">
      <div>
        <h3 className="text-xs uppercase font-mono tracking-widest text-text-secondary mb-1">
          IF WE DO NOTHING... (STRATEGY ALTERNATIVES)
        </h3>
        <p className="text-[10px] text-text-secondary font-mono mb-4">
          Downstream projections for major tactical decisions
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {branches.map((branch) => {
            const isRecommended = currentAction === branch.action;

            return (
              <div
                key={branch.id}
                className={`border p-4 rounded transition-all duration-300 ${
                  isRecommended
                    ? `${branch.borderGlow} ${branch.bgGlow} scale-[1.02] z-10`
                    : 'border-surface-panel bg-surface-panel/10 opacity-60 hover:opacity-90'
                }`}
              >
                <div className="flex justify-between items-center mb-3">
                  <span className={`text-[10px] font-bold tracking-wider font-mono ${branch.color}`}>
                    {branch.title}
                  </span>
                  {isRecommended && (
                    <span className={`text-[9px] font-bold font-mono px-1.5 py-0.5 rounded ${
                      branch.action === 'ATTACK' 
                        ? 'bg-accent-red/20 text-accent-red'
                        : branch.action === 'RECOVER'
                        ? 'bg-strategy-caution/20 text-strategy-caution'
                        : 'bg-strategy-safe/20 text-strategy-safe'
                    }`}>
                      RECOMMENDED
                    </span>
                  )}
                </div>

                <div className="space-y-2 text-xs font-mono">
                  <div className="flex justify-between border-b border-surface-panel/40 pb-1">
                    <span className="text-text-secondary">PROBABILITY</span>
                    <span className="text-text-primary font-bold telemetry-num">{branch.probability}</span>
                  </div>
                  <div className="flex justify-between border-b border-surface-panel/40 pb-1">
                    <span className="text-text-secondary">ENERGY SOC</span>
                    <span className="text-text-primary font-semibold telemetry-num">{branch.energy}</span>
                  </div>
                  <div className="flex justify-between border-b border-surface-panel/40 pb-1">
                    <span className="text-text-secondary">SPEED GAIN</span>
                    <span className="text-text-primary font-semibold telemetry-num">{branch.gain}</span>
                  </div>
                  <div className="flex justify-between border-b border-surface-panel/40 pb-1">
                    <span className="text-text-secondary">FINISH VALUE</span>
                    <span className={`font-bold ${isRecommended ? branch.color : 'text-text-primary'}`}>
                      {branch.finish}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">DNF RISK</span>
                    <span className="text-text-primary font-semibold telemetry-num">{branch.risk}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
