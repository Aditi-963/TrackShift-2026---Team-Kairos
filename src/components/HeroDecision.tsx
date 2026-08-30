import React from 'react';
import { useRace } from '../context/RaceContext';

export const HeroDecision: React.FC = () => {
  const {
    demoPhase,
    recommendation,
    executeAttack,
    raceState,
    isSandbox
  } = useRace();

  const { action, confidence, successProbability, energyCost, expectedGain, ruleCompliance, activeWindow } = recommendation;

  // Visual style config based on action
  let themeColor = 'border-strategy-safe';
  let glowColor = 'border-inset-green';
  let bgGradient = 'bg-strategy-safe/5';
  let textColor = 'text-strategy-safe';
  let bannerText = 'STEADY PACE';

  if (action === 'ATTACK') {
    themeColor = 'border-accent-red';
    glowColor = 'border-inset-red';
    bgGradient = 'bg-accent-red/5';
    textColor = 'text-accent-red';
    bannerText = 'CRITICAL OVERTAKE OPPORTUNITY';
  } else if (action === 'RECOVER') {
    themeColor = 'border-strategy-caution';
    glowColor = 'border-inset-amber';
    bgGradient = 'bg-strategy-caution/5';
    textColor = 'text-strategy-caution';
    bannerText = 'ENERGY DEFICIT WARNING';
  }

  // Factor breakdowns for Confidence (explainable AI)
  const factors = [
    { name: 'Overtake Probability', value: successProbability },
    { name: 'Energy Sufficiency', value: action === 'RECOVER' ? 30 : Math.round((raceState.energyRemaining / 10.0) * 100) },
    { name: 'Tyre Condition', value: Math.round(100 - raceState.tyreDegradation) },
    { name: 'Future Race Value', value: action === 'ATTACK' ? 84 : 76 },
    { name: 'Rule Compliance', value: ruleCompliance },
  ];

  // Helper to determine CTA button content & state
  const getCtaButton = () => {
    if (isSandbox) {
      return (
        <button
          disabled
          className="w-full py-4 text-xs font-mono font-bold tracking-widest bg-surface-panel text-text-secondary border border-surface-panel uppercase cursor-not-allowed"
        >
          [ Sandbox Override Active ]
        </button>
      );
    }

    switch (demoPhase) {
      case 'LAUNCH':
        return null;
      case 'HOLD_NORMAL':
      case 'CLOSING_GAP':
        return (
          <button
            disabled
            className="w-full py-4 text-xs font-mono font-bold tracking-widest bg-surface-panel text-text-secondary border border-surface-panel uppercase cursor-not-allowed"
          >
            [ Strategist Standby — Holding Position ]
          </button>
        );
      case 'RUNNING_SIMULATION':
        return (
          <button
            disabled
            className="w-full py-4 text-xs font-mono font-bold tracking-widest bg-surface-panel text-text-secondary border border-surface-panel uppercase cursor-not-allowed animate-pulse"
          >
            [ Strategy MCTS Simulation Running... ]
          </button>
        );
      case 'ATTACK_DETECTED':
        return (
          <button
            onClick={executeAttack}
            className="w-full py-4 text-xs font-mono font-bold tracking-widest bg-accent-red text-text-primary border border-accent-red uppercase hover:bg-transparent hover:text-accent-red transition-all cursor-pointer shadow-lg shadow-accent-red/20 hover:shadow-none glow-text-red active:translate-y-[1px]"
          >
            [ EXECUTE ATTACK NOW ]
          </button>
        );
      case 'EXECUTE_PRESSED':
        return (
          <button
            disabled
            className="w-full py-4 text-xs font-mono font-bold tracking-widest bg-accent-red/20 text-accent-red border border-accent-red/50 uppercase animate-pulse"
          >
            ● DECISION LOCKED — PREPARING DISPATCH
          </button>
        );
      case 'DEPLOYING':
        return (
          <button
            disabled
            className="w-full py-4 text-xs font-mono font-bold tracking-widest bg-accent-red text-text-primary border border-accent-red uppercase border-inset-red"
          >
            ⚡ ATTACK ACTIVE — BOOST PAYLOAD DISPATCHING
          </button>
        );
      case 'OVERTAKE_SUCCESSFUL':
        return (
          <button
            disabled
            className="w-full py-4 text-xs font-mono font-bold tracking-widest bg-strategy-safe text-text-primary border border-strategy-safe uppercase border-inset-green"
          >
            ✓ OVERTAKE SUCCESSFUL — P3 ACQUIRED
          </button>
        );
      case 'COOLDOWN':
        return (
          <button
            disabled
            className="w-full py-4 text-xs font-mono font-bold tracking-widest bg-surface-panel text-text-secondary border border-surface-panel uppercase"
          >
            [ Cooldown Pacing — Recovering Core Buffers ]
          </button>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 w-full">
      {/* Primary recommendation card */}
      <div className={`flex-1 bg-surface-panel/40 border ${themeColor} ${glowColor} ${bgGradient} p-6 flex flex-col justify-between relative overflow-hidden transition-all duration-300 min-h-[360px]`}>
        
        {/* State details & pulsing light when active */}
        <div className="absolute top-0 right-0 p-3 flex items-center gap-1.5 text-[9px] font-mono tracking-widest text-text-secondary">
          <span className="uppercase">{bannerText}</span>
          {action === 'ATTACK' && (
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-red opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent-red"></span>
            </span>
          )}
        </div>

        {/* Heading */}
        <div>
          <h3 className="text-xs uppercase font-mono tracking-widest text-text-secondary mb-1">
            SURGE RECOMMENDATION
          </h3>
          <div className="flex items-baseline gap-4 mt-2">
            <h2 className={`text-6xl font-bold font-heading tracking-wider ${textColor} ${action === 'ATTACK' ? 'glow-text-red' : action === 'RECOVER' ? 'glow-text-amber' : 'glow-text-green'}`}>
              {action}
            </h2>
            <span className="text-xs font-mono text-text-secondary lowercase">
              {activeWindow !== 'None Active' ? `at ${activeWindow}` : 'pacing state'}
            </span>
          </div>
        </div>

        {/* Core metrics grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-y border-surface-panel/50 py-5 my-6 font-mono text-left select-none">
          <div>
            <span className="text-[10px] text-text-secondary uppercase tracking-widest">SUCCESS RATE</span>
            <div className="text-2xl font-bold text-text-primary telemetry-num mt-1">
              {successProbability}%
            </div>
          </div>
          <div>
            <span className="text-[10px] text-text-secondary uppercase tracking-widest">ENERGY DEPLOY</span>
            <div className={`text-2xl font-bold telemetry-num mt-1 ${energyCost < 0 ? 'text-strategy-safe' : 'text-text-primary'}`}>
              {energyCost > 0 ? `-${energyCost.toFixed(1)} MJ` : energyCost < 0 ? `+${Math.abs(energyCost).toFixed(1)} MJ` : '0.0 MJ'}
            </div>
          </div>
          <div>
            <span className="text-[10px] text-text-secondary uppercase tracking-widest">EXPECTED GAIN</span>
            <div className="text-2xl font-bold text-text-primary telemetry-num mt-1">
              {expectedGain >= 0 ? `+${expectedGain.toFixed(2)}s` : `${expectedGain.toFixed(2)}s`}
            </div>
          </div>
          <div>
            <span className="text-[10px] text-text-secondary uppercase tracking-widest">RULE VALIDATOR</span>
            <div className="text-2xl font-bold mt-1 flex items-center gap-1.5">
              <span className={ruleCompliance === 100 ? 'text-strategy-safe' : 'text-strategy-caution'}>
                {ruleCompliance === 100 ? '✓ COMPLIANT' : '⚠ WARNING'}
              </span>
            </div>
          </div>
        </div>

        {/* CTA Overtake button */}
        <div className="w-full mt-auto">
          {getCtaButton()}
        </div>
      </div>

      {/* Model Confidence Breakdown Panel */}
      <div className="w-full lg:w-[380px] bg-surface-panel/40 border border-surface-panel p-6 flex flex-col justify-between select-none">
        <div>
          <h3 className="text-xs uppercase font-mono tracking-widest text-text-secondary mb-4">
            AI MODEL CONFIDENCE — {confidence}%
          </h3>

          <div className="space-y-4">
            {factors.map((f) => (
              <div key={f.name}>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-text-secondary">{f.name}</span>
                  <span className="text-text-primary font-bold telemetry-num">{f.value}%</span>
                </div>
                {/* Horizontal bar */}
                <div className="h-1.5 w-full bg-surface-panel relative rounded-full overflow-hidden">
                  <div
                    className={`h-full absolute left-0 top-0 transition-all duration-500 rounded-full ${
                      action === 'ATTACK'
                        ? 'bg-accent-red'
                        : action === 'RECOVER'
                        ? 'bg-strategy-caution'
                        : 'bg-strategy-safe'
                    }`}
                    style={{ width: `${f.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-[10px] font-mono text-text-secondary mt-6 border-t border-surface-panel/40 pt-4 leading-normal">
          MODEL: SURGE-XGBOOST-V0.1.4 <br />
          WEIGHTS: STOCHASTIC RACE-PLAYBOOK
        </div>
      </div>
    </div>
  );
};
