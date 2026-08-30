import React, { useState } from 'react';
import { useRace } from '../context/RaceContext';

interface CandidateWindow {
  id: string;
  name: string;
  success: number; // percentage
  energy: number; // MJ
  expectedGain: number; // seconds
  downstreamCost: number; // seconds
  netValue: number; // seconds
  risk: 'LOW' | 'CAUTION' | 'ATTACK';
}

export const OvertakeMatrix: React.FC = () => {
  const { recommendation } = useRace();
  const [hoveredNode, setHoveredNode] = useState<CandidateWindow | null>(null);

  const windows: CandidateWindow[] = [
    {
      id: 't3',
      name: 'Turn 3',
      success: 38,
      energy: 0.8,
      expectedGain: 0.18,
      downstreamCost: 0.05,
      netValue: 0.13,
      risk: 'LOW',
    },
    {
      id: 't6',
      name: 'Turn 6',
      success: 71,
      energy: 2.1,
      expectedGain: 0.62,
      downstreamCost: 0.14,
      netValue: 0.48,
      risk: 'ATTACK',
    },
    {
      id: 't9',
      name: 'Turn 9',
      success: 58,
      energy: 1.4,
      expectedGain: 0.45,
      downstreamCost: 0.10,
      netValue: 0.35,
      risk: 'CAUTION',
    },
    {
      id: 't12',
      name: 'Turn 12',
      success: 22,
      energy: 0.4,
      expectedGain: 0.11,
      downstreamCost: 0.02,
      netValue: 0.09,
      risk: 'LOW',
    },
  ];

  // Coordinates mapping helper
  // SVG width = 400, height = 240
  // X axis: Energy (0 to 3.0 MJ) -> maps to 40 - 360 px
  // Y axis: Success (0 to 100%) -> maps to 200 - 20 px
  const getCoords = (energy: number, success: number) => {
    const x = 40 + (energy / 3.0) * 320;
    const y = 200 - (success / 100) * 180;
    return { x, y };
  };

  const getRiskColor = (risk: CandidateWindow['risk']) => {
    switch (risk) {
      case 'ATTACK': return '#E10600';
      case 'CAUTION': return '#F9A825';
      case 'LOW': return '#2E7D32';
    }
  };

  return (
    <div className="w-full bg-surface-panel/40 border border-surface-panel p-6 flex flex-col justify-between select-none h-full relative">
      <div>
        <h3 className="text-xs uppercase font-mono tracking-widest text-text-secondary mb-1">
          OVERTAKE WINDOW MATRIX
        </h3>
        <p className="text-[10px] text-text-secondary font-mono mb-4">
          CANDIDATE DISPATCH WINDOWS (ENERGY DEPLOYMENT VS. REWARD PROBABILITY)
        </p>

        {/* Coordinate Chart */}
        <div className="relative w-full h-[240px] border-l border-b border-surface-panel bg-background-base/20 rounded">
          
          {/* Y Axis Grid lines */}
          <div className="absolute left-0 bottom-[180px] w-full border-t border-surface-panel/30 text-[9px] font-mono text-text-secondary pl-2 pt-0.5">
            100% SUCCESS
          </div>
          <div className="absolute left-0 bottom-[90px] w-full border-t border-surface-panel/30 text-[9px] font-mono text-text-secondary pl-2 pt-0.5">
            50%
          </div>
          <div className="absolute left-2 bottom-1 text-[9px] font-mono text-text-secondary">
            0%
          </div>

          {/* X Axis Grid lines */}
          <div className="absolute left-[160px] bottom-0 h-full border-l border-surface-panel/30 text-[9px] font-mono text-text-secondary pl-1 pt-1 flex items-end pb-1">
            1.5 MJ
          </div>
          <div className="absolute left-[320px] bottom-0 h-full border-l border-surface-panel/30 text-[9px] font-mono text-text-secondary pl-1 pt-1 flex items-end pb-1">
            3.0 MJ
          </div>

          <svg className="w-full h-full absolute inset-0">
            {/* Draw nodes */}
            {windows.map((win) => {
              const { x, y } = getCoords(win.energy, win.success);
              const isCurrentRec = win.name === 'Turn 6' && recommendation.action === 'ATTACK';
              const dotColor = getRiskColor(win.risk);

              return (
                <g key={win.id}>
                  {/* Outer glowing ring for recommended window */}
                  {isCurrentRec && (
                    <circle
                      cx={x}
                      cy={y}
                      r="12"
                      fill="transparent"
                      stroke={dotColor}
                      strokeWidth="1.5"
                      className="animate-ping opacity-40"
                    />
                  )}
                  {/* Outer ring */}
                  <circle
                    cx={x}
                    cy={y}
                    r={isCurrentRec ? 8 : 6}
                    fill="transparent"
                    stroke={dotColor}
                    strokeWidth="1.5"
                  />
                  {/* Core dot */}
                  <circle
                    cx={x}
                    cy={y}
                    r="4"
                    fill={dotColor}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredNode(win)}
                    onMouseLeave={() => setHoveredNode(null)}
                  />
                  {/* Label */}
                  <text
                    x={x + 10}
                    y={y + 4}
                    fill="#F5F5F5"
                    fontSize="9"
                    fontFamily="IBM Plex Mono"
                    fontWeight="bold"
                  >
                    {win.name}
                  </text>
                </g>
              );
            })}

            {/* Crosshair lines for hovered state */}
            {hoveredNode && (() => {
              const { x, y } = getCoords(hoveredNode.energy, hoveredNode.success);
              const color = getRiskColor(hoveredNode.risk);
              return (
                <g>
                  <line x1="40" y1={y} x2="360" y2={y} stroke={color} strokeWidth="1" strokeDasharray="3,3" opacity="0.5" />
                  <line x1={x} y1="20" x2={x} y2="200" stroke={color} strokeWidth="1" strokeDasharray="3,3" opacity="0.5" />
                </g>
              );
            })()}
          </svg>
        </div>
      </div>

      {/* Hover Info Card */}
      <div className="mt-4 border-t border-surface-panel/40 pt-4 h-16 flex items-center justify-between text-xs font-mono">
        {hoveredNode ? (
          <>
            <div className="text-left">
              <span className="text-[10px] text-text-secondary uppercase">WINDOW: </span>
              <span className="text-text-primary font-bold">{hoveredNode.name}</span>
              <span className="text-text-secondary ml-3 uppercase text-[10px]">NET VALUE: </span>
              <span className="text-strategy-safe font-bold">+{hoveredNode.netValue.toFixed(2)}s</span>
            </div>
            <div className="text-right text-[10px] text-text-secondary leading-normal">
              PROBABILITY: <span className="text-text-primary font-bold telemetry-num">{hoveredNode.success}%</span> | 
              ENERGY COST: <span className="text-text-primary font-bold telemetry-num">{hoveredNode.energy.toFixed(1)} MJ</span> <br />
              EXP GAIN: <span className="text-text-primary font-bold telemetry-num">+{hoveredNode.expectedGain.toFixed(2)}s</span>
            </div>
          </>
        ) : (
          <div className="text-text-secondary text-[10px] italic flex items-center justify-center w-full">
            Hover over matrix nodes to inspect alternative overtake sectors.
          </div>
        )}
      </div>
    </div>
  );
};
