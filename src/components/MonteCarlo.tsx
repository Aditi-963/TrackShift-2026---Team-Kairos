import React, { useState, useEffect } from 'react';
import { useRace } from '../context/RaceContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export const MonteCarlo: React.FC = () => {
  const { isSimulating, simulationResult, runMonteCarloSims, recommendation } = useRace();
  const [simProgress, setSimProgress] = useState(0);

  // Animate simulation progress counter
  useEffect(() => {
    let interval: any;
    if (isSimulating) {
      setSimProgress(0);
      const startTime = Date.now();
      const duration = 1100; // slightly shorter than 1200ms delay

      interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const percent = Math.min(100, Math.floor((elapsed / duration) * 100));
        setSimProgress(percent);
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isSimulating]);

  // Determine active strategy bar color
  const getBarColor = () => {
    switch (recommendation.action) {
      case 'ATTACK': return '#E10600'; // red
      case 'RECOVER': return '#F9A825'; // amber
      default: return '#2E7D32'; // green
    }
  };

  const getCustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface-panel border border-surface-panel/80 p-2 text-[10px] font-mono text-left">
          <p className="text-text-primary font-bold">{payload[0].name}</p>
          <p className="text-text-secondary mt-1">
            Probability: <span className="text-text-primary font-bold">{payload[0].value}%</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full bg-surface-panel/40 border border-surface-panel p-6 flex flex-col justify-between select-none h-full relative overflow-hidden">
      <div>
        <h3 className="text-xs uppercase font-mono tracking-widest text-text-secondary mb-1">
          MCTS OUTCOME SIMULATION
        </h3>
        <p className="text-[10px] text-text-secondary font-mono mb-4">
          PROBABILITY DISTRIBUTION PROFILE OVER 1,000 RACING ITERATIONS
        </p>

        <div className="relative h-[220px] flex items-center justify-center bg-background-base/20 rounded border border-surface-panel/30">
          
          {isSimulating ? (
            /* Calculating HUD state */
            <div className="flex flex-col items-center justify-center text-center p-4 z-10 font-mono">
              <span className="text-4xl text-accent-red animate-spin mb-3">⚡</span>
              <span className="text-xs tracking-wider text-text-primary uppercase font-bold">
                Running Monte Carlo Rollouts
              </span>
              <span className="text-[10px] text-text-secondary mt-1 telemetry-num">
                ITERATING MODEL PIPELINE: {simProgress * 10} / 1000 SEEDS
              </span>
              {/* Progress bar */}
              <div className="w-48 h-1 bg-surface-panel rounded-full overflow-hidden mt-3">
                <div className="h-full bg-accent-red transition-all duration-75" style={{ width: `${simProgress}%` }} />
              </div>
            </div>
          ) : simulationResult ? (
            /* Distribution Chart */
            <div className="w-full h-full p-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={simulationResult.distributionData} margin={{ top: 20, right: 10, left: -25, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="#9AA3B2" fontSize={10} tickLine={false} />
                  <YAxis stroke="#9AA3B2" fontSize={10} tickLine={false} domain={[0, 70]} />
                  <Tooltip content={getCustomTooltip} />
                  <Bar
                    dataKey="frequency"
                    fill={getBarColor()}
                    radius={[2, 2, 0, 0]}
                    animationDuration={600}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            /* Standby State */
            <div className="flex flex-col items-center justify-center text-center p-4 text-xs font-mono text-text-secondary">
              <span>Simulation Engine Standby.</span>
              <span className="text-[10px] mt-1">Awaiting rollout triggers to update finishing histograms.</span>
            </div>
          )}
        </div>
      </div>

      {/* Control row & output metrics */}
      <div className="mt-4 border-t border-surface-panel/40 pt-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono">
        {simulationResult && !isSimulating ? (
          <div className="grid grid-cols-3 gap-4 text-left w-full sm:w-auto">
            <div>
              <span className="text-[9px] text-text-secondary uppercase">PODIUM CHANCE</span>
              <span className="text-sm font-bold text-text-primary block telemetry-num">
                {simulationResult.podiumProbability}%
              </span>
            </div>
            <div>
              <span className="text-[9px] text-text-secondary uppercase">P3+ PROBABILITY</span>
              <span className="text-sm font-bold text-text-primary block telemetry-num">
                {simulationResult.p3PlusProbability}%
              </span>
            </div>
            <div>
              <span className="text-[9px] text-text-secondary uppercase">CRITICAL DNF RISK</span>
              <span className="text-sm font-bold text-accent-red block telemetry-num">
                {simulationResult.dnfRisk}%
              </span>
            </div>
          </div>
        ) : (
          <div className="text-[10px] text-text-secondary italic text-left">
            Rollouts evaluate DNF risks and podium percentages across PPO policies.
          </div>
        )}

        <button
          onClick={runMonteCarloSims}
          disabled={isSimulating}
          className="w-full sm:w-auto px-4 py-2 bg-surface-panel hover:bg-accent-red text-text-primary font-mono text-xs tracking-wider uppercase border border-surface-panel hover:border-accent-red cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          [ Run 1,000 Simulations ]
        </button>
      </div>
    </div>
  );
};
