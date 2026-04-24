import React from 'react';
import { AlertTriangle } from 'lucide-react';

export default function MetricsPanel({ summary }) {
  const nodes = summary ? summary.total_trees * 3 + 12 : 142; // mock calc or display standard
  const depth = summary ? summary.total_trees + 2 : 12;
  const cycles = summary ? summary.total_cycles : 3;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-4">
        <div className="glass-panel flex-1 p-4">
          <p className="text-[10px] font-bold text-gray-500 tracking-widest uppercase mb-1">Total Nodes</p>
          <p className="text-2xl font-semibold text-accent-blue">{summary ? 'Auto' : nodes}</p>
        </div>
        <div className="glass-panel flex-1 p-4">
          <p className="text-[10px] font-bold text-gray-500 tracking-widest uppercase mb-1">Max Depth</p>
          <p className="text-2xl font-semibold text-accent-purple">{summary ? 'Auto' : depth}</p>
        </div>
      </div>
      
      <div className={`glass-panel p-4 border ${cycles > 0 ? 'border-accent-red/30 bg-accent-red/5' : 'border-panel-border'}`}>
        <div className="flex items-center gap-2 mb-1">
          <AlertTriangle size={14} className={cycles > 0 ? "text-accent-red" : "text-gray-500"} />
          <p className="text-[10px] font-bold text-gray-500 tracking-widest uppercase">Cycles Detected</p>
        </div>
        <p className={`text-2xl font-semibold ${cycles > 0 ? "text-accent-red drop-shadow-[0_0_8px_rgba(255,59,106,0.5)]" : "text-gray-400"}`}>
          {cycles}
        </p>
      </div>
    </div>
  );
}
