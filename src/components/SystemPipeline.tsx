import React, { useState } from 'react';

interface NodeProps {
  label: string;
  sub: string;
  active?: boolean;
}

const PipelineNode: React.FC<NodeProps> = ({ label, sub, active = true }) => {
  return (
    <div className={`p-2.5 border text-center font-mono rounded min-w-[120px] transition-colors duration-300 ${
      active 
        ? 'border-accent-red bg-accent-red/5 shadow-[0_0_8px_rgba(225,6,0,0.1)]' 
        : 'border-surface-panel bg-surface-panel/20 opacity-50'
    }`}>
      <span className="text-[10px] text-text-primary font-bold block">{label}</span>
      <span className="text-[8px] text-text-secondary block mt-0.5 uppercase tracking-wider">{sub}</span>
    </div>
  );
};

export const SystemPipeline: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="w-full bg-surface-panel/40 border border-surface-panel select-none">
      
      {/* Header Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex justify-between items-center text-xs font-mono tracking-widest text-text-secondary uppercase hover:text-text-primary transition-colors cursor-pointer"
      >
        <span>⚡ SYSTEM CORE ARCHITECTURE PIPELINE</span>
        <span>{isOpen ? '[ COLLAPSE ]' : '[ EXPAND ]'}</span>
      </button>

      {/* Pipeline body */}
      {isOpen && (
        <div className="px-6 pb-6 border-t border-surface-panel/30 pt-6 bg-background-base/10 overflow-x-auto">
          <div className="flex flex-col xl:flex-row items-center justify-between gap-4 min-w-[900px] py-2 relative">
            
            {/* Connecting line */}
            <div className="hidden xl:block absolute left-4 right-4 top-[22px] h-[1px] bg-gradient-to-r from-accent-red/20 via-strategy-safe/25 to-accent-red/20 -z-10" />

            <PipelineNode label="FASTF1 / SIM" sub="Data Engine Feed" />
            
            <div className="text-accent-red text-xs font-bold animate-pulse-slow">▶</div>
            
            <PipelineNode label="RACE STATE" sub="Normalized telemetry" />
            
            <div className="text-accent-red text-xs font-bold animate-pulse-slow">▶</div>
            
            <PipelineNode label="XGBOOST SCORER" sub="Overtake probability" />
            
            <div className="text-accent-red text-xs font-bold animate-pulse-slow">▶</div>
            
            <PipelineNode label="MCTS TREE" sub="1,000 Rollouts" />
            
            <div className="text-accent-red text-xs font-bold animate-pulse-slow">▶</div>
            
            <PipelineNode label="PPO POLICY" sub="Strategy Refinement" />
            
            <div className="text-accent-red text-xs font-bold animate-pulse-slow">▶</div>
            
            <PipelineNode label="RULE VALIDATOR" sub="Deterministic Check" />
            
            <div className="text-accent-red text-xs font-bold animate-pulse-slow">▶</div>
            
            <PipelineNode label="SURGE DECISION" sub="Action Output" />
            
          </div>
          
          <div className="text-[10px] text-text-secondary font-mono text-left mt-4 leading-normal">
            DATA LINK STATUS: <span className="text-strategy-safe font-bold">NOMINAL</span> | 
            SYNC FREQUENCY: <span className="text-text-primary font-bold">10 Hz</span> | 
            POLICY WEIGHTS: <span className="text-text-primary">SURGE-PPO-LIVE-2026</span>
          </div>
        </div>
      )}
    </div>
  );
};
