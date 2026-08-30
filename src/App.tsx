import React from 'react';
import { RaceProvider, useRace } from './context/RaceContext';
import { LaunchScreen } from './components/LaunchScreen';
import { TopNav } from './components/TopNav';
import { RaceHeader } from './components/RaceHeader';
import { DemoController } from './components/DemoController';
import { HeroDecision } from './components/HeroDecision';
import { WhySurge } from './components/WhySurge';
import { EnergyCommand } from './components/EnergyCommand';
import { TrackMap } from './components/TrackMap';
import { TelemetrySparklines } from './components/TelemetrySparklines';
import { OvertakeMatrix } from './components/OvertakeMatrix';
import { StrategyBranches } from './components/StrategyBranches';
import { WhatIfSandbox } from './components/WhatIfSandbox';
import { RuleValidator } from './components/RuleValidator';
import { MonteCarlo } from './components/MonteCarlo';
import { EventLog } from './components/EventLog';
import { SystemPipeline } from './components/SystemPipeline';

const Cockpit: React.FC = () => {
  const { demoPhase, startDemo } = useRace();

  if (demoPhase === 'LAUNCH') {
    return <LaunchScreen onEnter={startDemo} />;
  }

  return (
    <div className="min-h-screen bg-background-base text-text-primary flex flex-col relative overflow-y-auto bg-grid-pattern pb-12 select-none">
      
      {/* Top Navigation */}
      <TopNav />

      {/* Primary Race Strip Context */}
      <RaceHeader />

      {/* Main Content Area */}
      <main className="max-w-[1600px] w-full mx-auto px-6 py-6 flex flex-col gap-6">
        
        {/* Live Demo Status Controller */}
        <DemoController />

        {/* First Row: Hero Decision Card + AI Factor Confidence & Why Surge explainability */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
          <div className="xl:col-span-8">
            <HeroDecision />
          </div>
          <div className="xl:col-span-4">
            <WhySurge />
          </div>
        </div>

        {/* Second Row: Energy gauge + Track map + Telemetry streams */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
          <EnergyCommand />
          <TrackMap />
          <TelemetrySparklines />
        </div>

        {/* Third Row: Overtake Window Matrix (Scatter Plot) + Alternative Strategies + What-If sandbox */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
          <OvertakeMatrix />
          <StrategyBranches />
          <WhatIfSandbox />
        </div>

        {/* Fourth Row: Hard rule compliance + Monte Carlo outcome + Terminal Event log */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
          <RuleValidator />
          <MonteCarlo />
          <EventLog />
        </div>

        {/* Bottom row: Architecture logic flow chart (collapsible) */}
        <SystemPipeline />

      </main>
    </div>
  );
};

function App() {
  return (
    <RaceProvider>
      <Cockpit />
    </RaceProvider>
  );
}

export default App;
