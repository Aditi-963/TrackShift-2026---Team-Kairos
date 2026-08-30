import React from 'react';
import { useRace } from '../context/RaceContext';

export const EventLog: React.FC = () => {
  const { logs, clearLogs } = useRace();

  // Color mapping based on log category
  const categoryColorMap = {
    SYSTEM: 'text-cyan-400',
    TELEMETRY: 'text-text-secondary',
    STRATEGY: 'text-strategy-safe',
    RULE: 'text-strategy-caution',
    ENGINE: 'text-accent-red font-bold',
  };

  return (
    <div className="w-full bg-surface-panel/40 border border-surface-panel p-6 flex flex-col justify-between select-none h-full">
      <div>
        {/* Header row */}
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-xs uppercase font-mono tracking-widest text-text-primary">
              LIVE TACTICAL LOG
            </h3>
            <p className="text-[10px] text-text-secondary font-mono">
              REAL-TIME ENGINE TRANSACTIONS
            </p>
          </div>
          <button
            onClick={clearLogs}
            className="px-2.5 py-1 bg-surface-panel hover:bg-surface-panel/85 text-text-secondary hover:text-text-primary font-mono text-[9px] uppercase tracking-wider border border-surface-panel/60 transition-colors cursor-pointer"
          >
            Clear Log
          </button>
        </div>

        {/* Scrollable terminal list */}
        <div className="h-[220px] overflow-y-auto border border-surface-panel/45 bg-background-base/40 p-4 rounded font-mono text-xs text-left space-y-2 select-text">
          {logs.length > 0 ? (
            logs.map((log) => (
              <div key={log.id} className="flex items-start gap-4 hover:bg-surface-panel/10 px-1 py-0.5 transition-colors">
                <span className="text-text-secondary text-[10px] select-none telemetry-num mt-0.5">
                  [{log.timestamp}]
                </span>
                <span className={`text-[10px] uppercase font-bold tracking-wider select-none min-w-[75px] ${categoryColorMap[log.category]}`}>
                  {log.category}
                </span>
                <span className="text-text-primary text-[11px] leading-relaxed break-all">
                  {log.message}
                </span>
              </div>
            ))
          ) : (
            <div className="text-text-secondary italic text-center py-10">
              Terminal buffer empty. Awaiting engine transactions...
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 border-t border-surface-panel/40 pt-4 flex justify-between items-center text-[10px] font-mono text-text-secondary">
        <div>STREAM LINK: ONLINE</div>
        <div>BUFFER: {logs.length} ACTIONS</div>
      </div>
    </div>
  );
};
