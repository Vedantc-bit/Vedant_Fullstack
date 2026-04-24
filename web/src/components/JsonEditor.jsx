import React from 'react';
import { Code, Play } from 'lucide-react';

export default function JsonEditor({ inputText, setInputText, onSubmit, loading, error }) {
  return (
    <div className="glass-panel flex-1 flex flex-col overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-panel-border bg-black/20">
        <div className="flex items-center gap-2 text-accent-blue">
          <Code size={16} />
          <h3 className="text-xs font-semibold tracking-wide">Graph Definition (JSON)</h3>
        </div>
        <span className="text-[10px] text-gray-500 uppercase tracking-wider">Format</span>
      </div>
      
      <div className="flex-1 relative">
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          className="w-full h-full bg-transparent text-gray-300 font-mono text-xs p-4 resize-none focus:outline-none focus:ring-1 focus:ring-accent-blue/30 leading-relaxed"
          spellCheck="false"
        />
      </div>

      {error && (
        <div className="px-4 py-2 bg-accent-red/10 border-t border-accent-red/20 text-accent-red text-xs">
          {error}
        </div>
      )}

      <div className="p-4 border-t border-panel-border bg-black/20">
        <button 
          onClick={onSubmit}
          disabled={loading}
          className="btn-primary flex items-center justify-center gap-2"
        >
          {loading ? (
            <span className="animate-spin h-4 w-4 border-2 border-white/20 border-t-white rounded-full" />
          ) : (
            <>
              <Play size={14} fill="currentColor" /> ANALYZE GRAPH
            </>
          )}
        </button>
      </div>
    </div>
  );
}
