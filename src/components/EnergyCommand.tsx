import React from 'react';
import { useRace } from '../context/RaceContext';
import { LineChart, Line, ResponsiveContainer, YAxis, XAxis } from 'recharts';

export const EnergyCommand: React.FC = () => {
  const { raceState, recommendation } = useRace();
  const { energyRemaining, energyMax, energyReserve } = raceState;

  // Calculate percentage of remaining energy
  const percentage = (energyRemaining / energyMax) * 100;

  // Color matching based on threshold
  let strokeColor = '#2E7D32'; // green
  if (energyRemaining < 3.5) {
    strokeColor = '#E10600'; // red
  } else if (energyRemaining < 5.0) {
    strokeColor = '#F9A825'; // amber
  }

  // Radial SVG math
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  // Sparkline data representing energy depletion over last 8 laps
  // Let's generate a list of past energy states based on current lap and energy
  const getHistoricalTrend = () => {
    const startEnergy = 10.0;
    const history = [];
    const lapStep = (startEnergy - energyRemaining) / 8;
    for (let i = 8; i >= 0; i--) {
      history.push({
        lap: raceState.lap - i,
        energy: parseFloat((startEnergy - i * lapStep).toFixed(2)),
      });
    }
    return history;
  };

  const chartData = getHistoricalTrend();

  return (
    <div className="w-full bg-surface-panel/40 border border-surface-panel p-6 flex flex-col justify-between select-none h-full">
      <div>
        <h3 className="text-xs uppercase font-mono tracking-widest text-text-secondary mb-4">
          ENERGY CORE COMMAND
        </h3>

        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* Circular SVG Radial Gauge */}
          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              {/* Background circle */}
              <circle
                cx="72"
                cy="72"
                r={radius}
                stroke="#1C212C"
                strokeWidth="10"
                fill="transparent"
              />
              {/* Foreground circle representing charge */}
              <circle
                cx="72"
                cy="72"
                r={radius}
                stroke={strokeColor}
                strokeWidth="10"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-300"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center font-mono">
              <span className="text-2xl font-bold text-text-primary telemetry-num">
                {energyRemaining.toFixed(2)}
              </span>
              <span className="text-[10px] text-text-secondary">MJ / 10.0</span>
            </div>
          </div>

          {/* Stats grid */}
          <div className="flex-1 grid grid-cols-2 gap-4 text-xs font-mono text-left w-full">
            <div>
              <span className="text-text-secondary uppercase text-[10px] tracking-wider block">MAX DEPLOYABLE</span>
              <span className="text-text-primary font-bold telemetry-num">{energyMax.toFixed(1)} MJ</span>
            </div>
            <div>
              <span className="text-text-secondary uppercase text-[10px] tracking-wider block">STRATEGIC LIMIT</span>
              <span className="text-strategy-caution font-bold telemetry-num">{energyReserve.toFixed(1)} MJ</span>
            </div>
            <div>
              <span className="text-text-secondary uppercase text-[10px] tracking-wider block">CURRENT LAP BURN</span>
              <span className="text-text-primary font-bold telemetry-num">
                {recommendation.action === 'ATTACK' ? '2.10 MJ' : recommendation.action === 'RECOVER' ? '-1.20 MJ' : '0.20 MJ'}
              </span>
            </div>
            <div>
              <span className="text-text-secondary uppercase text-[10px] tracking-wider block">PROJECTED FINISH</span>
              <span className="text-strategy-safe font-bold telemetry-num">
                {(energyRemaining - (recommendation.action === 'ATTACK' ? 1.5 : 0.8)).toFixed(2)} MJ
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Energy Trend Sparkline chart */}
      <div className="mt-6 border-t border-surface-panel/40 pt-4 flex flex-col justify-end">
        <div className="flex justify-between items-center text-xs font-mono mb-2">
          <span className="text-text-secondary uppercase text-[10px] tracking-wider">ENERGY DEPLOYMENT HISTORY</span>
          <span className="text-strategy-safe text-[10px]">NOMINAL DOWNSTREAM TREND</span>
        </div>
        <div className="h-20 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
              <XAxis dataKey="lap" hide />
              <YAxis domain={[0, 10]} hide />
              <Line
                type="monotone"
                dataKey="energy"
                stroke={strokeColor}
                strokeWidth={2}
                dot={false}
                animationDuration={500}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
