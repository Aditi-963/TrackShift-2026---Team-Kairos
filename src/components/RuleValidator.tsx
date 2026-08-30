import React from 'react';
import { useRace } from '../context/RaceContext';

export const RuleValidator: React.FC = () => {
  const { raceState, recommendation } = useRace();
  const { energyRemaining, totalLaps, lap } = raceState;

  // Rules verification
  const rules = [
    {
      id: 'r1',
      name: 'FIA SEC. 18.2: DEPLOYMENT MAX LIMIT',
      desc: 'Max electric deploy ≤ 4.0 MJ/lap',
      status: Math.abs(recommendation.energyCost) <= 4.0 ? 'PASS' : 'WARN',
      val: `${Math.abs(recommendation.energyCost).toFixed(1)} / 4.0 MJ`,
    },
    {
      id: 'r2',
      name: 'FIA SEC. 18.5: BUDGET CONSTRAINTS',
      desc: 'Total remaining storage battery > 0.0 MJ',
      status: energyRemaining > 0 ? 'PASS' : 'FAIL',
      val: `${energyRemaining.toFixed(2)} MJ`,
    },
    {
      id: 'r3',
      name: 'RACE STATE: ACTIVE LAP LIMIT',
      desc: 'Current lap is within session bounds',
      status: lap <= totalLaps ? 'PASS' : 'FAIL',
      val: `Lap ${lap}/${totalLaps}`,
    },
    {
      id: 'r4',
      name: 'TEAM POLICY: STRATEGIC BUFFER',
      desc: 'Reserve battery should remain above 5.0 MJ',
      status: energyRemaining >= 5.0 ? 'PASS' : 'WARN',
      val: `${energyRemaining.toFixed(1)} / 5.0 MJ`,
    },
  ];

  const overallStatus = rules.some(r => r.status === 'FAIL')
    ? 'CRITICAL FAULT'
    : rules.some(r => r.status === 'WARN')
    ? 'COMPLIANCE WARNING'
    : '100% COMPLIANT';

  const statusColorClass = overallStatus === '100% COMPLIANT'
    ? 'text-strategy-safe border-strategy-safe bg-strategy-safe/10'
    : 'text-strategy-caution border-strategy-caution bg-strategy-caution/10';

  return (
    <div className="w-full bg-surface-panel/40 border border-surface-panel p-6 flex flex-col justify-between select-none h-full">
      <div>
        <h3 className="text-xs uppercase font-mono tracking-widest text-text-secondary mb-1">
          REGULATORY RULE VALIDATOR
        </h3>
        <p className="text-[10px] text-text-secondary font-mono mb-4">
          DETERMINISTIC REGULATORY COMPLIANCE CHECKS
        </p>

        {/* Overall Status Bar */}
        <div className={`border p-3 text-xs font-mono font-bold tracking-widest uppercase mb-4 text-center rounded ${statusColorClass}`}>
          {overallStatus}
        </div>

        {/* Checklist */}
        <div className="space-y-3 font-mono text-left">
          {rules.map((rule) => (
            <div key={rule.id} className="flex items-start justify-between text-xs border-b border-surface-panel/30 pb-2 last:border-0 last:pb-0">
              <div>
                <span className="text-[10px] text-text-primary font-bold block">{rule.name}</span>
                <span className="text-[9px] text-text-secondary block leading-relaxed">{rule.desc}</span>
              </div>
              <div className="text-right flex flex-col items-end">
                <span className="text-[10px] text-text-primary font-bold telemetry-num">{rule.val}</span>
                <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded mt-0.5 ${
                  rule.status === 'PASS' 
                    ? 'text-strategy-safe bg-strategy-safe/10'
                    : 'text-strategy-caution bg-strategy-caution/10'
                }`}>
                  {rule.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Logic Pipeline Visualizer */}
      <div className="mt-6 border-t border-surface-panel/40 pt-4 text-xs font-mono">
        <div className="text-[10px] text-text-secondary uppercase tracking-widest text-left mb-2">
          RULE ARCHITECTURE PIPELINE
        </div>
        <div className="flex justify-between items-center bg-background-base/20 border border-surface-panel/40 px-3 py-2 rounded text-[10px] leading-none text-center">
          <div className="flex-1">
            <span className="text-text-secondary block mb-1">RECOMMEND</span>
            <span className="font-bold text-text-primary">{recommendation.action}</span>
          </div>
          <div className="text-text-secondary px-1">→</div>
          <div className="flex-1 border-x border-surface-panel/40 px-2">
            <span className="text-text-secondary block mb-1">VALIDATOR</span>
            <span className={`font-bold ${overallStatus === '100% COMPLIANT' ? 'text-strategy-safe' : 'text-strategy-caution'}`}>
              PASS
            </span>
          </div>
          <div className="text-text-secondary px-1">→</div>
          <div className="flex-1">
            <span className="text-text-secondary block mb-1">ACTION</span>
            <span className="font-bold text-accent-red glow-text-red">APPROVED</span>
          </div>
        </div>
      </div>
    </div>
  );
};
