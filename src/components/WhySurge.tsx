import React from 'react';
import { useRace } from '../context/RaceContext';

export const WhySurge: React.FC = () => {
  const { raceState, recommendation } = useRace();
  const { action } = recommendation;

  // Determine reasoning parameters
  const isAttack = action === 'ATTACK';
  const isRecover = action === 'RECOVER';

  const items = [
    {
      num: '01',
      label: 'GAP TO CAR AHEAD',
      value: `${raceState.gapAhead.toFixed(2)}s`,
      threshold: 'Target: < 1.50s',
      interpretation: raceState.gapAhead < 1.50 ? 'THRESHOLD CROSSED' : 'OUTSIDE RANGE',
      status: raceState.gapAhead < 1.50 ? 'SAFE' : 'CAUTION',
    },
    {
      num: '02',
      label: 'DRS OPPORTUNITY',
      value: raceState.drsAvailable ? 'ARMED' : 'UNAVAILABLE',
      threshold: 'Required: TRUE',
      interpretation: raceState.drsAvailable ? 'ZONE ACTIVE' : 'LOCKED',
      status: raceState.drsAvailable ? 'SAFE' : 'CAUTION',
    },
    {
      num: '03',
      label: 'SPEED DELTA',
      value: `+${raceState.speedDelta.toFixed(1)} km/h`,
      threshold: 'Minimum: +4.0 km/h',
      interpretation: raceState.speedDelta >= 4.0 ? 'OVERTAKE GAIN HIGH' : 'INSUFFICIENT DELTA',
      status: raceState.speedDelta >= 4.0 ? 'SAFE' : 'CAUTION',
    },
    {
      num: '04',
      label: 'CURRENT SOC ENERGY',
      value: `${raceState.energyRemaining.toFixed(2)} MJ`,
      threshold: 'Buffer Limit: 5.0 MJ',
      interpretation: raceState.energyRemaining >= 5.0 ? 'SUFFICIENT RESERVE' : 'DEFICIT LEVEL',
      status: raceState.energyRemaining >= 5.0 ? 'SAFE' : isRecover ? 'CRITICAL' : 'CAUTION',
    },
    {
      num: '05',
      label: 'DOWNSTREAM COST',
      value: isAttack ? '2.1 MJ payload' : isRecover ? '-1.2 MJ harvest' : '0.2 MJ pacing',
      threshold: 'Allowed: < 3.0 MJ',
      interpretation: isAttack ? 'LEAVES 5.7 MJ SAFE' : isRecover ? 'CHARGES BATTERY' : 'HOLDS LEVEL',
      status: isRecover ? 'SAFE' : isAttack ? 'CAUTION' : 'SAFE',
    },
    {
      num: '06',
      label: 'ESTIMATED RISK PROFILE',
      value: isAttack ? 'MODERATE' : isRecover ? 'LOW' : 'LOW',
      threshold: 'Critical Max: HIGH',
      interpretation: isAttack ? '4% DNF CHANCE' : '0.5% DNF CHANCE',
      status: isAttack ? 'CAUTION' : 'SAFE',
    },
  ];

  return (
    <div className="w-full bg-surface-panel/40 border border-surface-panel p-6 flex flex-col justify-between select-none h-full">
      <div>
        <h3 className="text-xs uppercase font-mono tracking-widest text-text-secondary mb-4">
          WHY THIS CALL? (EXPLAINABLE TELEMETRY EVIDENCE)
        </h3>

        <div className="divide-y divide-surface-panel/40">
          {items.map((item) => (
            <div key={item.num} className="grid grid-cols-12 gap-2 py-3 text-xs font-mono items-center">
              {/* Number tag */}
              <div className="col-span-1 text-accent-red font-bold">{item.num}</div>
              
              {/* Metric Label */}
              <div className="col-span-4 flex flex-col">
                <span className="text-text-primary font-semibold">{item.label}</span>
                <span className="text-[10px] text-text-secondary">{item.threshold}</span>
              </div>

              {/* Current Value */}
              <div className="col-span-3 text-right pr-2">
                <span className="text-text-primary font-bold telemetry-num">{item.value}</span>
              </div>

              {/* Interpretation */}
              <div className="col-span-4 text-right">
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                    item.status === 'SAFE'
                      ? 'text-strategy-safe bg-strategy-safe/10 border border-strategy-safe/25'
                      : item.status === 'CRITICAL'
                      ? 'text-accent-red bg-accent-red/10 border border-accent-red/25'
                      : 'text-strategy-caution bg-strategy-caution/10 border border-strategy-caution/25'
                  }`}
                >
                  {item.interpretation}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
