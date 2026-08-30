import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import type {
  RaceState,
  Recommendation,
  SimulationResult,
  LogEntry,
  WhatIfInputs,
  DemoPhase,
  RecommendationAction,
} from '../types/race';

interface RaceContextType {
  // States
  demoPhase: DemoPhase;
  raceState: RaceState;
  recommendation: Recommendation;
  isSandbox: boolean;
  sandboxInputs: WhatIfInputs;
  logs: LogEntry[];
  isSimulating: boolean;
  simulationResult: SimulationResult | null;
  latency: number;
  isDemoActive: boolean;

  // Actions
  startDemo: () => void;
  stopDemo: () => void;
  resetDemo: () => void;
  executeAttack: () => void;
  toggleSandbox: (enable: boolean) => void;
  updateSandboxInputs: (inputs: Partial<WhatIfInputs>) => void;
  runMonteCarloSims: () => void;
  addLog: (category: LogEntry['category'], message: string) => void;
  clearLogs: () => void;
}

const RaceContext = createContext<RaceContextType | undefined>(undefined);

// Helper to generate IDs
const generateId = () => Math.random().toString(36).substring(2, 9);

// Helper to get formatted timestamp
const getTimestamp = () => {
  const now = new Date();
  return now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0');
};

// Initial default state (Scenario state at lap 34)
const defaultRaceState: RaceState = {
  lap: 34,
  totalLaps: 57,
  position: 4,
  gapAhead: 1.42,
  gapBehind: 0.91,
  tyreCompound: 'MEDIUM',
  tyreAge: 12,
  tyreDegradation: 23,
  drsAvailable: true,
  speed: 312,
  throttle: 85,
  brake: 0,
  batteryPercentage: 78,
  energyRemaining: 7.8,
  energyMax: 10.0,
  energyReserve: 5.0,
  sector: 2,
  trackProgress: 42,
  speedDelta: 8.4,
};

// Default recommendation
const defaultRecommendation: Recommendation = {
  action: 'ATTACK',
  confidence: 84,
  successProbability: 71,
  energyCost: 2.1,
  expectedGain: 0.62,
  ruleCompliance: 100,
  reasoning: [
    'Gap has fallen below optimal attack threshold (1.50s)',
    'DRS available in Sector 2 / 3 straight',
    'Speed delta of +8.4 km/h provides high straight-line authority',
    'Energy reserve (7.8 MJ) remains above critical strategic limit (5.0 MJ)',
    'Tyre degradation (23%) is within performance window for high-energy deployment',
  ],
  activeWindow: 'Turn 6 -> Turn 9',
  timestamp: getTimestamp(),
};

// Initial sandbox inputs matching defaults
const defaultSandboxInputs: WhatIfInputs = {
  energy: 7.8,
  gap: 1.42,
  tyreDegradation: 23,
  lapsRemaining: 23,
  drs: true,
};

export const RaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [demoPhase, setDemoPhase] = useState<DemoPhase>('LAUNCH');
  const [raceState, setRaceState] = useState<RaceState>(defaultRaceState);
  const [recommendation, setRecommendation] = useState<Recommendation>(defaultRecommendation);
  const [isSandbox, setIsSandbox] = useState<boolean>(false);
  const [sandboxInputs, setSandboxInputs] = useState<WhatIfInputs>(defaultSandboxInputs);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null);
  const [latency, setLatency] = useState<number>(142);
  const [isDemoActive, setIsDemoActive] = useState<boolean>(false);

  // References for simulation loops to avoid stale state in intervals
  const stateRef = useRef<RaceState>(raceState);
  const phaseRef = useRef<DemoPhase>(demoPhase);
  const isSandboxRef = useRef<boolean>(isSandbox);
  const demoTimerRef = useRef<any>(null);

  useEffect(() => {
    stateRef.current = raceState;
  }, [raceState]);

  useEffect(() => {
    phaseRef.current = demoPhase;
  }, [demoPhase]);

  useEffect(() => {
    isSandboxRef.current = isSandbox;
  }, [isSandbox]);

  // Initial pre-populated logs
  useEffect(() => {
    const initialLogs: LogEntry[] = [
      { id: generateId(), timestamp: '21:12:05.102', category: 'SYSTEM', message: 'SURGE Decision Engine v0.1 Initialized' },
      { id: generateId(), timestamp: '21:12:05.210', category: 'RULE', message: 'Regulatory Rulebook F1-2026 Loaded' },
      { id: generateId(), timestamp: '21:14:01.405', category: 'ENGINE', message: 'MCTS Search Tree initialized with 1,000 Rollouts/decision' },
      { id: generateId(), timestamp: '21:14:15.890', category: 'TELEMETRY', message: 'Telemetry link established - Latency 142ms' },
      { id: generateId(), timestamp: '21:14:30.012', category: 'RULE', message: 'Hard Rule Validator: 100% COMPLIANT' },
      { id: generateId(), timestamp: '21:14:32.410', category: 'STRATEGY', message: 'DRS window detected - entering Sector 2 DRS zone' },
    ];
    setLogs(initialLogs);
  }, []);

  const addLog = (category: LogEntry['category'], message: string) => {
    setLogs((prev) => [
      {
        id: generateId(),
        timestamp: getTimestamp(),
        category,
        message,
      },
      ...prev,
    ].slice(0, 100)); // Limit to last 100 logs
  };

  const clearLogs = () => setLogs([]);

  // Mock decision logic function
  const runDecisionEngine = (
    gap: number,
    energy: number,
    drs: boolean,
    tyreDegradation: number,
    _lapsRemaining: number
  ): Recommendation => {
    let action: RecommendationAction = 'HOLD';
    const reasoning: string[] = [];
    let probability = 38;
    let cost = 0.0;
    let gain = 0.0;
    let confidence = 75;

    // Rule compliance is deterministic
    // If we exceed battery reserve, it is cautioned
    const compliance = energy > 3.0 ? 100 : 80;

    // Logic
    if (energy < 4.0) {
      action = 'RECOVER';
      probability = 15 + Math.round((10 - gap) * 2);
      cost = -1.2; // RECOVER harvests energy
      gain = -0.15;
      confidence = 88;
      reasoning.push('Energy remaining is critical (< 4.0 MJ). Preservation is required.');
      if (gap > 2.0) reasoning.push('Gap ahead is large; no immediate threat of position loss.');
      reasoning.push('Harvesting ERS battery cells in braking zones (recovers ~1.2 MJ/lap).');
    } else if (gap < 1.5 && drs && energy >= 5.0 && tyreDegradation < 50) {
      action = 'ATTACK';
      probability = Math.round(75 - gap * 10 - tyreDegradation * 0.1);
      cost = 2.1;
      gain = 0.62;
      confidence = Math.round(90 - gap * 5 - (10 - energy) * 2);
      reasoning.push(`Gap is below optimal attack threshold of 1.50s (Current: ${gap.toFixed(2)}s).`);
      reasoning.push('DRS is activated, providing +8.4 km/h speed authority.');
      reasoning.push(`Energy reserve (${energy.toFixed(1)} MJ) remains above the strategic limit (5.0 MJ).`);
      reasoning.push(`Tyres (${tyreDegradation}% degradation) are within high-grip performance window.`);
    } else {
      action = 'HOLD';
      probability = Math.round(45 - gap * 5);
      cost = 0.2; // minimal deployment
      gain = 0.05;
      confidence = 82;
      if (gap >= 1.5) reasoning.push(`Gap ahead (${gap.toFixed(2)}s) is outside high-probability attack window.`);
      if (!drs) reasoning.push('DRS is currently UNAVAILABLE in this sector.');
      if (tyreDegradation >= 50) reasoning.push('Tyres are heavily degraded; hold position to preserve remaining tread.');
      reasoning.push('Pacing laps: keeping pace with traffic while conserving battery core temperature.');
    }

    return {
      action,
      confidence: Math.max(10, Math.min(100, confidence)),
      successProbability: Math.max(5, Math.min(99, probability)),
      energyCost: cost,
      expectedGain: gain,
      ruleCompliance: compliance,
      reasoning,
      activeWindow: action === 'ATTACK' ? 'Turn 6 -> Turn 9' : 'None Active',
      timestamp: getTimestamp(),
    };
  };

  // Run Monte Carlo simulation
  const runMonteCarloSims = () => {
    setIsSimulating(true);
    addLog('ENGINE', 'Monte Carlo simulator started: Running 1,000 Rollouts...');

    setTimeout(() => {
      setIsSimulating(false);
      const isAtt = recommendation.action === 'ATTACK';
      const isRec = recommendation.action === 'RECOVER';

      // Generate distribution frequencies for Finish positions
      const attackDist = [
        { name: 'P1', frequency: 5 },
        { name: 'P2', frequency: 15 },
        { name: 'P3', frequency: 45 },
        { name: 'P4', frequency: 31 },
        { name: 'P5', frequency: 3 },
        { name: 'DNF', frequency: 1 },
      ];

      const holdDist = [
        { name: 'P1', frequency: 1 },
        { name: 'P2', frequency: 4 },
        { name: 'P3', frequency: 18 },
        { name: 'P4', frequency: 65 },
        { name: 'P5', frequency: 11 },
        { name: 'DNF', frequency: 1 },
      ];

      const recoverDist = [
        { name: 'P1', frequency: 0 },
        { name: 'P2', frequency: 2 },
        { name: 'P3', frequency: 10 },
        { name: 'P4', frequency: 45 },
        { name: 'P5', frequency: 40 },
        { name: 'DNF', frequency: 3 },
      ];

      const currentDist = isAtt ? attackDist : isRec ? recoverDist : holdDist;

      setSimulationResult({
        action: recommendation.action,
        p3PlusProbability: isAtt ? 65 : isRec ? 12 : 23,
        podiumProbability: isAtt ? 42 : isRec ? 8 : 19,
        dnfRisk: isAtt ? 4.0 : isRec ? 0.5 : 1.0,
        distributionData: currentDist,
      });

      addLog(
        'ENGINE',
        `MCTS Simulation Complete: ATTACK wins in ${isAtt ? '710' : isRec ? '180' : '380'}/1000 rollouts.`
      );
    }, 1200); // 1.2s animation delay
  };

  // Toggle Sandbox Mode
  const toggleSandbox = (enable: boolean) => {
    setIsSandbox(enable);
    if (enable) {
      addLog('SYSTEM', 'SANDBOX MODE ACTIVE: Pausing live race feed. Manual sliders loaded.');
      // calculate recommendation instantly based on current sandbox values
      const rec = runDecisionEngine(
        sandboxInputs.gap,
        sandboxInputs.energy,
        sandboxInputs.drs,
        sandboxInputs.tyreDegradation,
        sandboxInputs.lapsRemaining
      );
      setRecommendation(rec);
    } else {
      addLog('SYSTEM', 'SANDBOX DEACTIVATED: Reconnecting to live race state feed.');
      // restore live recommendation
      const state = stateRef.current;
      const rec = runDecisionEngine(
        state.gapAhead,
        state.energyRemaining,
        state.drsAvailable,
        state.tyreDegradation,
        state.totalLaps - state.lap
      );
      setRecommendation(rec);
    }
  };

  // Update Sandbox Inputs
  const updateSandboxInputs = (newInputs: Partial<WhatIfInputs>) => {
    setSandboxInputs((prev) => {
      const updated = { ...prev, ...newInputs };
      // recalculate recommendation instantly
      const rec = runDecisionEngine(
        updated.gap,
        updated.energy,
        updated.drs,
        updated.tyreDegradation,
        updated.lapsRemaining
      );
      setRecommendation(rec);
      return updated;
    });
  };

  // Background Telemetry Simulation Loop
  useEffect(() => {
    const telemInterval = setInterval(() => {
      // Simulate network latency fluctuations
      setLatency((prev) => {
        const noise = Math.floor(Math.random() * 9) - 4; // -4 to +4 ms
        const next = prev + noise;
        return Math.max(130, Math.min(160, next));
      });

      // Skip live updates if sandbox mode is active
      if (isSandboxRef.current) return;

      const currentPhase = phaseRef.current;
      if (currentPhase === 'LAUNCH') return;

      // Handle phases in Live Demo Mode
      if (currentPhase === 'DEPLOYING') {
        // Speed surge, full throttle, no brakes during overtake
        setRaceState((prev) => {
          const nextProgress = (prev.trackProgress + 0.6) % 100;
          const nextSector = nextProgress < 33 ? 1 : nextProgress < 66 ? 2 : 3;

          // Deploy battery energy quickly
          const newEnergy = Math.max(5.7, prev.energyRemaining - 0.05);
          const newBattery = Math.round((newEnergy / 10.0) * 100);

          // Close gap fast
          const newGap = Math.max(0.05, prev.gapAhead - 0.03);

          return {
            ...prev,
            trackProgress: nextProgress,
            sector: nextSector as 1 | 2 | 3,
            speed: 328 + Math.floor(Math.random() * 4), // Top speed surge
            throttle: 100,
            brake: 0,
            energyRemaining: parseFloat(newEnergy.toFixed(2)),
            batteryPercentage: newBattery,
            gapAhead: parseFloat(newGap.toFixed(2)),
            speedDelta: 12.8, // Speed delta increases
          };
        });
        return;
      }

      // Standard telemetry oscillation
      setRaceState((prev) => {
        // Increment track progress
        const speedFactor = prev.speed / 360; // relative speed
        const nextProgress = (prev.trackProgress + 0.25 * speedFactor) % 100;

        // Determine Sector
        const nextSector = nextProgress < 33 ? 1 : nextProgress < 66 ? 2 : 3;

        // If sector changes, log it
        if (nextSector !== prev.sector) {
          setTimeout(() => addLog('TELEMETRY', `Entered Sector ${nextSector} - Track Temp: 34.2°C`), 0);
        }

        // Simulate throttle/brake oscillations based on track sectors
        // Let's assume turns are around progress 10-15%, 40-48%, 75-80%
        let targetSpeed = 312;
        let targetThrottle = 85;
        let targetBrake = 0;

        const p = nextProgress;
        if ((p > 8 && p < 18) || (p > 38 && p < 50) || (p > 72 && p < 82)) {
          // Cornering zones: slow down, apply brakes, drop throttle
          targetSpeed = 160 + Math.floor(Math.random() * 30);
          targetThrottle = 10 + Math.floor(Math.random() * 20);
          targetBrake = 60 + Math.floor(Math.random() * 25);
        } else {
          // Straight line speed
          targetSpeed = 300 + Math.floor(Math.random() * 18);
          targetThrottle = 90 + Math.floor(Math.random() * 10);
          targetBrake = 0;
        }

        // Slowly degrade tyres
        const nextTyreDegradation = parseFloat((prev.tyreDegradation + 0.003).toFixed(3));
        const nextTyreAge = nextProgress < prev.trackProgress ? prev.tyreAge + 1 : prev.tyreAge;
        const nextLap = nextProgress < prev.trackProgress ? prev.lap + 1 : prev.lap;

        if (nextLap !== prev.lap) {
          setTimeout(() => addLog('SYSTEM', `Completed Lap ${prev.lap}. Starting Lap ${nextLap}.`), 0);
        }

        // Let gaps fluctuate slightly
        let nextGapAhead = prev.gapAhead;
        let nextGapBehind = prev.gapBehind;

        // If not in demo transitions, let gaps drift
        if (currentPhase === 'HOLD_NORMAL') {
          nextGapAhead = parseFloat((prev.gapAhead + (Math.random() * 0.04 - 0.02)).toFixed(3));
          nextGapBehind = parseFloat((prev.gapBehind + (Math.random() * 0.02 - 0.01)).toFixed(3));
        }

        // Very slowly consume battery (holding consumes 0.1 MJ per lap, simulated as very slow drain)
        const nextEnergy = parseFloat(Math.max(4.0, prev.energyRemaining - 0.0005).toFixed(4));
        const nextBattery = Math.round((nextEnergy / 10.0) * 100);

        return {
          ...prev,
          lap: nextLap,
          tyreAge: nextTyreAge,
          tyreDegradation: nextTyreDegradation,
          trackProgress: nextProgress,
          sector: nextSector as 1 | 2 | 3,
          speed: targetSpeed,
          throttle: targetThrottle,
          brake: targetBrake,
          gapAhead: nextGapAhead,
          gapBehind: nextGapBehind,
          energyRemaining: nextEnergy,
          batteryPercentage: nextBattery,
        };
      });
    }, 100);

    return () => clearInterval(telemInterval);
  }, []);

  // Demo sequence timeline controller
  const startDemo = () => {
    setIsDemoActive(true);
    setDemoPhase('HOLD_NORMAL');
    // Reset state to initial scenario
    setRaceState(defaultRaceState);
    setRecommendation(runDecisionEngine(
      defaultRaceState.gapAhead,
      defaultRaceState.energyRemaining,
      defaultRaceState.drsAvailable,
      defaultRaceState.tyreDegradation,
      defaultRaceState.totalLaps - defaultRaceState.lap
    ));
    clearLogs();

    addLog('SYSTEM', 'LIVE DEMO SEQUENCE INITIATED');
    addLog('STRATEGY', 'Phase 1: Normal race pacing. Recommended state: HOLD.');
    addLog('TELEMETRY', 'Tracking Car ahead P3 [Gap: 1.84s]. DRS Active: false.');

    // Clear old timer if any
    if (demoTimerRef.current) clearTimeout(demoTimerRef.current);

    // Timeline steps
    // Step 2: Gap Closes (after 10s)
    demoTimerRef.current = setTimeout(() => {
      setDemoPhase('CLOSING_GAP');
      setRaceState((prev) => ({
        ...prev,
        gapAhead: 1.42,
        drsAvailable: true,
        speedDelta: 8.4,
      }));
      setRecommendation((prev) => ({
        ...prev,
        action: 'HOLD',
        successProbability: 52,
        activeWindow: 'Turn 6 (Approaching)',
        reasoning: [
          'Gap closed to 1.42s - entering attack trigger threshold (1.50s)',
          'DRS active status: ARMED',
          'Awaiting MCTS rollouts to verify thermal and downstream battery impact',
        ],
      }));
      addLog('STRATEGY', 'Phase 2: Overtake trigger crossed. Gap closed to 1.42s.');
      addLog('STRATEGY', 'DRS Armed. Running strategy MCTS verification...');

      // Step 3: Run Monte Carlo rollouts (after another 8s)
      demoTimerRef.current = setTimeout(() => {
        setDemoPhase('RUNNING_SIMULATION');
        addLog('ENGINE', 'MCTS validation triggered: Evaluating downstream energy impact...');
        setIsSimulating(true);

        demoTimerRef.current = setTimeout(() => {
          setIsSimulating(false);
          setDemoPhase('ATTACK_DETECTED');
          const finalAttackRec = runDecisionEngine(1.42, 7.8, true, 23, 23);
          setRecommendation(finalAttackRec);
          setSimulationResult({
            action: 'ATTACK',
            p3PlusProbability: 68,
            podiumProbability: 42,
            dnfRisk: 4.0,
            distributionData: [
              { name: 'P1', frequency: 5 },
              { name: 'P2', frequency: 15 },
              { name: 'P3', frequency: 45 },
              { name: 'P4', frequency: 31 },
              { name: 'P5', frequency: 3 },
              { name: 'DNF', frequency: 1 },
            ],
          });
          addLog('ENGINE', 'Monte Carlo Complete: Overtake probability peaked at 71%.');
          addLog('STRATEGY', 'Phase 3: High-confidence window open. Recommendation: ATTACK.');
          addLog('RULE', 'Rule compliance check: PASSED. 2.1 MJ cost is within limits.');
        }, 1500);
      }, 8000);
    }, 10000);
  };

  const stopDemo = () => {
    setIsDemoActive(false);
    if (demoTimerRef.current) clearTimeout(demoTimerRef.current);
    addLog('SYSTEM', 'LIVE DEMO PAUSED');
  };

  const resetDemo = () => {
    setIsDemoActive(false);
    setIsSandbox(false);
    if (demoTimerRef.current) clearTimeout(demoTimerRef.current);
    setDemoPhase('LAUNCH');
    setRaceState(defaultRaceState);
    setRecommendation(defaultRecommendation);
    setSimulationResult(null);
    setIsSimulating(false);
    addLog('SYSTEM', 'SURGE dashboard reset to default launch state.');
  };

  const executeAttack = () => {
    if (demoPhase !== 'ATTACK_DETECTED') return;

    setDemoPhase('EXECUTE_PRESSED');
    addLog('STRATEGY', 'ATTACK DECISION LOCKED BY STRATEGIST');
    addLog('RULE', 'Deterministic Validator: Deployment authorization granted.');
    addLog('ENGINE', 'Deploying boost payload: 2.1 MJ energy release');

    // Start energy deployment sub-timeline
    setTimeout(() => {
      setDemoPhase('DEPLOYING');
      addLog('TELEMETRY', 'ERS cells: Deploying at MAX rate (4.0 MJ/lap equivalent)');

      // Transition to success state after 4 seconds of flashing deployment
      setTimeout(() => {
        setDemoPhase('OVERTAKE_SUCCESSFUL');
        addLog('STRATEGY', 'OVERTAKE EXECUTED: Position advanced P4 -> P3!');
        addLog('SYSTEM', 'Telemetry: Gap to Car ahead (P2) reset to +2.48s');

        // Apply state changes from successful attack
        setRaceState((prev) => ({
          ...prev,
          position: 3,
          gapAhead: 2.48,
          gapBehind: 0.42, // Overtaken car is now right behind
          energyRemaining: 5.7,
          batteryPercentage: 57,
          throttle: 85,
          speed: 310,
        }));

        // Trigger cooldown HOLD recommendation
        setTimeout(() => {
          setDemoPhase('COOLDOWN');
          const cooldownRec = runDecisionEngine(2.48, 5.7, true, 23, 23);
          setRecommendation(cooldownRec);
          addLog('STRATEGY', 'Phase 5: Cool down. Energy reserve depleted to 5.7 MJ.');
          addLog('STRATEGY', 'Recommendation shifted to HOLD. Recovering thermal cell buffers.');
        }, 3000);
      }, 4000);
    }, 1500);
  };

  return (
    <RaceContext.Provider
      value={{
        demoPhase,
        raceState,
        recommendation,
        isSandbox,
        sandboxInputs,
        logs,
        isSimulating,
        simulationResult,
        latency,
        isDemoActive,
        startDemo,
        stopDemo,
        resetDemo,
        executeAttack,
        toggleSandbox,
        updateSandboxInputs,
        runMonteCarloSims,
        addLog,
        clearLogs,
      }}
    >
      {children}
    </RaceContext.Provider>
  );
};

export const useRace = () => {
  const context = useContext(RaceContext);
  if (context === undefined) {
    throw new Error('useRace must be used within a RaceProvider');
  }
  return context;
};
