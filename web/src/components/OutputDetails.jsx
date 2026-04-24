import React from 'react';
import { ShieldAlert, AlertCircle, Fingerprint } from 'lucide-react';

export default function OutputDetails({ data }) {
  if (!data) return null;

  return (
    <div className="flex flex-col gap-4 mt-2">
      
      {/* Identity Card */}
      <div className="glass-panel p-4">
        <div className="flex items-center gap-2 text-accent-blue mb-3">
          <Fingerprint size={16} />
          <h3 className="text-xs font-semibold tracking-wide uppercase">Identity Verification</h3>
        </div>
        <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-xs">
          <div>
            <p className="text-gray-500 font-bold tracking-wider mb-0.5" style={{ fontSize: '10px' }}>USER ID</p>
            <p className="text-gray-300 font-mono bg-black/30 py-1 px-2 rounded">{data.user_id}</p>
          </div>
          <div>
            <p className="text-gray-500 font-bold tracking-wider mb-0.5" style={{ fontSize: '10px' }}>ROLL NUMBER</p>
            <p className="text-gray-300 font-mono bg-black/30 py-1 px-2 rounded">{data.college_roll_number}</p>
          </div>
          <div className="col-span-2">
            <p className="text-gray-500 font-bold tracking-wider mb-0.5" style={{ fontSize: '10px' }}>EMAIL ID</p>
            <p className="text-gray-300 font-mono bg-black/30 py-1 px-2 rounded">{data.email_id}</p>
          </div>
        </div>
      </div>

      {/* Invalid Entries */}
      {data.invalid_entries?.length > 0 && (
        <div className="glass-panel p-4 border border-accent-red/20 bg-accent-red/5">
          <div className="flex items-center gap-2 text-accent-red mb-3">
            <ShieldAlert size={16} />
            <h3 className="text-xs font-semibold tracking-wide uppercase">Invalid Entries</h3>
            <span className="ml-auto bg-accent-red/20 text-accent-red text-[10px] px-2 py-0.5 rounded-full font-bold">
              {data.invalid_entries.length}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {data.invalid_entries.map((item, idx) => (
              <span key={idx} className="bg-accent-red/10 text-accent-red border border-accent-red/20 text-[10px] font-mono px-2 py-1 rounded-full">
                {item}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Duplicate Edges */}
      {data.duplicate_edges?.length > 0 && (
        <div className="glass-panel p-4 border border-orange-500/20 bg-orange-500/5">
          <div className="flex items-center gap-2 text-orange-400 mb-3">
            <AlertCircle size={16} />
            <h3 className="text-xs font-semibold tracking-wide uppercase">Duplicate Edges</h3>
            <span className="ml-auto bg-orange-500/20 text-orange-400 text-[10px] px-2 py-0.5 rounded-full font-bold">
              {data.duplicate_edges.length}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {data.duplicate_edges.map((item, idx) => (
              <span key={idx} className="bg-orange-500/10 text-orange-400 border border-orange-500/20 text-[10px] font-mono px-2 py-1 rounded-full">
                {item}
              </span>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
