import React, { useEffect, useState } from 'react';
import { useRace } from '../context/RaceContext';

interface SparklineProps {
  data: number[];
  min: number;
  max: number;
  stroke: string;
  fill?: string;
  height?: number;
}

const Sparkline: React.FC<SparklineProps> = ({ data, min, max, stroke, fill, height = 30 }) => {
  if (data.length === 0) return null;
  const width = 160;
  
  // Map points to SVG coordinates
  const points = data.map((val, idx) => {
    const x = (idx / (data.length - 1)) * width;
    // Prevent divide by zero
    const range = max - min || 1;
    const y = height - ((val - min) / range) * height;
    return `${x},${y}`;
  });

  const pathD = `M ${points.join(' L ')}`;
  const areaD = `${pathD} L ${width},${height} L 0,${height} Z`;

  return (
    <svg width={width} height={height} className="overflow-visible select-none">
      {fill && (
        <path d={areaD} fill={fill} opacity="0.15" />
      )}
      <path d={pathD} fill="none" stroke={stroke} strokeWidth="1.5" />
    </svg>
  );
};

export const TelemetrySparklines: React.FC = () => {
  const { raceState, recommendation } = useRace();
  const [speedHistory, setSpeedHistory] = useState<number[]>([]);
  const [throttleHistory, setThrottleHistory] = useState<number[]>([]);
  const [gapHistory, setGapHistory] = useState<number[]>([]);
  const [energyHistory, setEnergyHistory] = useState<number[]>([]);

  // Capture telemetry ticks to build rolling buffer
  useEffect(() => {
    const maxHistory = 25;
    
    setSpeedHistory((prev) => [...prev, raceState.speed].slice(-maxHistory));
    setThrottleHistory((prev) => [...prev, raceState.throttle].slice(-maxHistory));
    setGapHistory((prev) => [...prev, raceState.gapAhead].slice(-maxHistory));
    
    const currentBurn = recommendation.action === 'ATTACK' 
      ? 2.1 
      : recommendation.action === 'RECOVER' 
      ? -1.2 
      : 0.2;
    setEnergyHistory((prev) => [...prev, currentBurn].slice(-maxHistory));

  }, [raceState.speed, raceState.throttle, raceState.gapAhead, recommendation.action]);

  return (
    <div className="w-full bg-surface-panel/40 border border-surface-panel p-6 flex flex-col justify-between select-none h-full">
      <div>
        <h3 className="text-xs uppercase font-mono tracking-widest text-text-secondary mb-4">
          REAL-TIME TELEMETRY STREAM
        </h3>

        <div className="space-y-4">
          
          {/* 1. Speed */}
          <div className="flex items-center justify-between border-b border-surface-panel/40 pb-3">
            <div className="text-left">
              <span className="text-[10px] text-text-secondary uppercase tracking-widest block font-mono">SPEED</span>
              <span className="text-sm font-bold text-text-primary telemetry-num">{raceState.speed} <span className="text-xs font-normal text-text-secondary">km/h</span></span>
            </div>
            <Sparkline data={speedHistory} min={100} max={350} stroke="#F5F5F5" />
          </div>

          {/* 2. Throttle */}
          <div className="flex items-center justify-between border-b border-surface-panel/40 pb-3">
            <div className="text-left">
              <span className="text-[10px] text-text-secondary uppercase tracking-widest block font-mono">THROTTLE / BRAKE</span>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs font-bold text-strategy-safe telemetry-num">T: {raceState.throttle}%</span>
                <span className="text-xs font-bold text-accent-red telemetry-num">B: {raceState.brake}%</span>
              </div>
            </div>
            <Sparkline data={throttleHistory} min={0} max={100} stroke="#2E7D32" fill="#2E7D32" />
          </div>

          {/* 3. Gap */}
          <div className="flex items-center justify-between border-b border-surface-panel/40 pb-3">
            <div className="text-left">
              <span className="text-[10px] text-text-secondary uppercase tracking-widest block font-mono">GAP AHEAD</span>
              <span className="text-sm font-bold text-text-primary telemetry-num">{raceState.gapAhead.toFixed(2)} <span className="text-xs font-normal text-text-secondary">s</span></span>
            </div>
            <Sparkline data={gapHistory} min={0.5} max={3.0} stroke="#F9A825" />
          </div>

          {/* 4. Energy Deployment */}
          <div className="flex items-center justify-between">
            <div className="text-left">
              <span className="text-[10px] text-text-secondary uppercase tracking-widest block font-mono">ERS DEPLOYMENT RATE</span>
              <span className="text-sm font-bold text-text-primary telemetry-num">
                {recommendation.action === 'ATTACK' 
                  ? '2.10 MJ' 
                  : recommendation.action === 'RECOVER' 
                  ? '-1.20 MJ' 
                  : '0.20 MJ'} 
                <span className="text-xs font-normal text-text-secondary">/lap</span>
              </span>
            </div>
            <Sparkline data={energyHistory} min={-2.0} max={3.0} stroke="#E10600" fill="#E10600" />
          </div>

        </div>
      </div>
    </div>
  );
};
