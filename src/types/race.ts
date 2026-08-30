export type RecommendationAction = 'ATTACK' | 'HOLD' | 'RECOVER';

export interface RaceState {
  lap: number;
  totalLaps: number;
  position: number;
  gapAhead: number; // in seconds
  gapBehind: number; // in seconds
  tyreCompound: 'SOFT' | 'MEDIUM' | 'HARD' | 'INTER' | 'WET';
  tyreAge: number; // in laps
  tyreDegradation: number; // percentage (0 to 100)
  drsAvailable: boolean;
  speed: number; // in km/h
  throttle: number; // percentage (0-100)
  brake: number; // percentage (0-100)
  batteryPercentage: number; // 0-100
  energyRemaining: number; // in MJ
  energyMax: number; // in MJ
  energyReserve: number; // in MJ
  sector: 1 | 2 | 3;
  trackProgress: number; // percentage (0-100) around the track
  speedDelta: number; // in km/h relative to car ahead
}

export interface Recommendation {
  action: RecommendationAction;
  confidence: number; // percentage (0-100)
  successProbability: number; // percentage (0-100)
  energyCost: number; // in MJ
  expectedGain: number; // in seconds, e.g. +0.62
  ruleCompliance: number; // percentage (0-100)
  reasoning: string[];
  activeWindow: string; // e.g., "Turn 6 -> Turn 9"
  timestamp: string; // local time string
}

export interface StrategyBranch {
  title: string;
  energyRemaining: number;
  successProbability: number;
  expectedGain: number;
  finishPosition: number;
  dnfRisk: number;
}

export interface SimulationResult {
  action: RecommendationAction;
  p3PlusProbability: number;
  podiumProbability: number;
  dnfRisk: number;
  distributionData: { name: string; frequency: number }[];
}

export interface LogEntry {
  id: string;
  timestamp: string;
  category: 'SYSTEM' | 'TELEMETRY' | 'STRATEGY' | 'RULE' | 'ENGINE';
  message: string;
}

export interface WhatIfInputs {
  energy: number; // 0 to 10 MJ
  gap: number; // 0 to 5 seconds
  tyreDegradation: number; // 0 to 100%
  lapsRemaining: number; // 1 to 57
  drs: boolean;
}

export type DemoPhase =
  | 'LAUNCH'
  | 'HOLD_NORMAL'
  | 'CLOSING_GAP'
  | 'RUNNING_SIMULATION'
  | 'ATTACK_DETECTED'
  | 'EXECUTE_PRESSED'
  | 'DEPLOYING'
  | 'OVERTAKE_SUCCESSFUL'
  | 'COOLDOWN';
