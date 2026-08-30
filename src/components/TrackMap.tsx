import React from 'react';
import { useRace } from '../context/RaceContext';

interface Point {
  x: number;
  y: number;
}

export const TrackMap: React.FC = () => {
  const { raceState, recommendation } = useRace();
  const { trackProgress, gapAhead, gapBehind } = raceState;

  // 15 coordinates that outline a stylized racing circuit (approx. 500x300 viewBox)
  const trackPoints: Point[] = [
    { x: 100, y: 60 },   // Start/Finish Straight
    { x: 220, y: 60 },   
    { x: 300, y: 60 },   // Sector 1 Straight
    { x: 420, y: 100 },  // Turn 1 (Sweeper)
    { x: 440, y: 170 },  // Turn 2
    { x: 380, y: 220 },  // Turn 3 (Hairpin)
    { x: 300, y: 180 },  // Turn 4 (Infield)
    { x: 260, y: 240 },  // Turn 5
    { x: 200, y: 260 },  // Turn 6 (Overtake Window Entry - 45%)
    { x: 130, y: 240 },  // Turn 7
    { x: 80, y: 200 },   // Turn 8 (Overtake Window Exit - 58%)
    { x: 60, y: 140 },   // Turn 9
    { x: 120, y: 130 },  // Turn 10 (S3 Straight)
    { x: 180, y: 140 },  // Turn 11
    { x: 160, y: 90 },   // Turn 12
    { x: 100, y: 60 },   // Loop back
  ];

  // Helper to interpolate coordinate at a given progress percentage (0 - 100)
  const getPointAtProgress = (progress: number): Point => {
    // Normalize progress to [0, 100)
    const p = (progress + 100) % 100;
    const len = trackPoints.length - 1;
    const rawPos = (p / 100) * len;
    const index = Math.floor(rawPos);
    const factor = rawPos - index;

    const startPt = trackPoints[index];
    const endPt = trackPoints[index + 1] || trackPoints[0];

    return {
      x: startPt.x + (endPt.x - startPt.x) * factor,
      y: startPt.y + (endPt.y - startPt.y) * factor,
    };
  };

  // Compute position of vehicles along the track
  // Scale gaps to progress percentage (e.g. 1 second gap ~ 3% track progress)
  const progressAhead = trackProgress + gapAhead * 2.5;
  const progressBehind = trackProgress - gapBehind * 2.5;

  const ourCarPt = getPointAtProgress(trackProgress);
  const carAheadPt = getPointAtProgress(progressAhead);
  const carBehindPt = getPointAtProgress(progressBehind);

  // Convert points array to SVG path string
  const getPathD = (points: Point[]) => {
    return points.reduce((d, pt, idx) => {
      return idx === 0 ? `M ${pt.x} ${pt.y}` : `${d} L ${pt.x} ${pt.y}`;
    }, '') + ' Z';
  };

  const isOvertakingActive = recommendation.action === 'ATTACK';

  // Highlight segment: Turn 6 to Turn 9 is approx index 8 to 11 (progress 45% to 62%)
  const overtakePathPoints = trackPoints.slice(8, 12);
  const overtakePathD = getPathD(overtakePathPoints);

  return (
    <div className="w-full bg-surface-panel/40 border border-surface-panel p-6 flex flex-col justify-between select-none h-full relative">
      <div>
        <h3 className="text-xs uppercase font-mono tracking-widest text-text-secondary mb-1">
          LIVE CIRCUIT POSITION
        </h3>
        <p className="text-[10px] text-text-secondary font-mono mb-4">
          REAL-TIME TELEMETRY TRACKER (SECTORS S1 - S3)
        </p>

        {/* SVG track canvas */}
        <div className="relative w-full h-[260px] bg-background-base/20 rounded flex items-center justify-center border border-surface-panel/30">
          <svg
            viewBox="0 0 500 300"
            className="w-full h-full p-4"
          >
            {/* Base grey track */}
            <path
              d={getPathD(trackPoints)}
              fill="none"
              stroke="#2E3646"
              strokeWidth="12"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {/* Infill race lane line */}
            <path
              d={getPathD(trackPoints)}
              fill="none"
              stroke="#0B0E14"
              strokeWidth="2"
              strokeDasharray="4,6"
              strokeLinejoin="round"
              className="opacity-50"
            />

            {/* Overtake Window Highlight Segment (glowing red when active) */}
            <path
              d={overtakePathD}
              fill="none"
              stroke={isOvertakingActive ? '#E10600' : '#404B60'}
              strokeWidth="14"
              strokeLinejoin="round"
              strokeLinecap="round"
              className={`transition-all duration-300 opacity-60 ${isOvertakingActive ? 'animate-pulse' : ''}`}
            />

            {/* DRS Zone indicators */}
            {/* DRS 1 (Start straight, index 0 to 2) */}
            <path
              d={getPathD(trackPoints.slice(0, 3))}
              fill="none"
              stroke="#2E7D32"
              strokeWidth="14"
              strokeLinejoin="round"
              strokeLinecap="round"
              className="opacity-20"
            />

            {/* Sector Markers Labels */}
            <text x="140" y="50" fill="#9AA3B2" fontSize="9" fontFamily="IBM Plex Mono">S1</text>
            <text x="320" y="230" fill="#9AA3B2" fontSize="9" fontFamily="IBM Plex Mono">S2</text>
            <text x="70" y="115" fill="#9AA3B2" fontSize="9" fontFamily="IBM Plex Mono">S3</text>

            {/* Overtake Window Label */}
            <text x="110" y="275" fill={isOvertakingActive ? '#E10600' : '#9AA3B2'} fontSize="9" fontFamily="IBM Plex Mono" fontWeight="bold">
              {isOvertakingActive ? '▲ ATTACK SECTOR (T6 - T9)' : 'PACING SECTOR'}
            </text>

            {/* Car Behind Marker (Blue) */}
            <g>
              <circle cx={carBehindPt.x} cy={carBehindPt.y} r="7" fill="#0B0E14" stroke="#2563EB" strokeWidth="2.5" />
              <text x={carBehindPt.x - 3} y={carBehindPt.y + 3} fill="#2563EB" fontSize="8" fontWeight="bold" fontFamily="IBM Plex Mono">B</text>
            </g>

            {/* Car Ahead Marker (Orange) */}
            <g>
              <circle cx={carAheadPt.x} cy={carAheadPt.y} r="7" fill="#0B0E14" stroke="#F9A825" strokeWidth="2.5" />
              <text x={carAheadPt.x - 3} y={carAheadPt.y + 3} fill="#F9A825" fontSize="8" fontWeight="bold" fontFamily="IBM Plex Mono">A</text>
            </g>

            {/* Our Car Marker (Racing Red / Glowing) */}
            <g>
              <circle cx={ourCarPt.x} cy={ourCarPt.y} r="9" fill="#E10600" className={isOvertakingActive ? 'animate-ping opacity-45' : ''} />
              <circle cx={ourCarPt.x} cy={ourCarPt.y} r="7" fill="#0B0E14" stroke="#E10600" strokeWidth="2.5" />
              <text x={ourCarPt.x - 4} y={ourCarPt.y + 3} fill="#E10600" fontSize="8" fontWeight="bold" fontFamily="IBM Plex Mono">P4</text>
            </g>
          </svg>
        </div>
      </div>

      {/* Track Legend */}
      <div className="mt-4 border-t border-surface-panel/40 pt-4 flex justify-between items-center text-[10px] font-mono text-text-secondary">
        <div className="flex gap-4">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full border border-[#2563EB] bg-[#0B0E14]" />
            CAR BEHIND (P5)
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full border border-[#E10600] bg-[#0B0E14]" />
            OUR CAR (P4)
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full border border-[#F9A825] bg-[#0B0E14]" />
            CAR AHEAD (P3)
          </span>
        </div>
        <div className="flex gap-4">
          <span className="text-[#2E7D32]">■ DRS ZONE</span>
          <span className={isOvertakingActive ? 'text-accent-red font-bold animate-pulse' : 'text-[#404B60]'}>
            ■ ATTACK ZONE
          </span>
        </div>
      </div>
    </div>
  );
};
