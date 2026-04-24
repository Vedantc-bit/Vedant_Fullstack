import React, { useState } from 'react';
import { Settings, LayoutGrid, User, Box, Play, FileJson, Layers, BarChart2, Download, HelpCircle, FileText } from 'lucide-react';
import './index.css';
import MetricsPanel from './components/MetricsPanel';
import JsonEditor from './components/JsonEditor';
import OutputDetails from './components/OutputDetails';
import GraphCanvas from './components/GraphCanvas';

function App() {
  const [inputText, setInputText] = useState('[\n  "A->B",\n  "A->C",\n  "B->D",\n  "C->E",\n  "E->F",\n  "X->Y",\n  "Y->Z",\n  "Z->X",\n  "P->Q",\n  "Q->R",\n  "G->H",\n  "G->H",\n  "G->I"\n]');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      let parsedArray = [];
      try {
        const parsedJson = JSON.parse(inputText);
        if (Array.isArray(parsedJson)) {
          parsedArray = parsedJson;
        } else if (parsedJson && Array.isArray(parsedJson.data)) {
          parsedArray = parsedJson.data;
        } else if (parsedJson && Array.isArray(parsedJson.edges)) {
          // Attempt to map complex JSON back to A->B strings if user inputs exactly what's in the image
          parsedArray = parsedJson.edges.map(e => `${e.source}->${e.target}`);
        } else {
          throw new Error("JSON format not recognized");
        }
      } catch (e) {
        parsedArray = inputText
          .replace(/["']/g, '')
          .split(/[\n,]+/)
          .map(s => s.trim())
          .filter(s => s.length > 0);
      }

      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
      const response = await fetch(`${apiUrl}/bfhl`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: parsedArray })
      });

      const data = await response.json();

      if (!response.ok || data.is_success === false) {
        throw new Error(data.error || 'Failed to process nodes');
      }

      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleExportSVG = () => {
    const svgElement = document.getElementById('graph-svg-export');
    if (!svgElement) {
      alert("Please run an analysis to generate a graph before exporting.");
      return;
    }
    
    // Ensure XML namespace is present for valid SVG
    if (!svgElement.getAttribute('xmlns')) {
      svgElement.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    }

    const svgData = new XMLSerializer().serializeToString(svgElement);
    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'glacier-graph-export.svg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex h-screen w-screen font-sans">
      
      {/* Sidebar */}
      <aside className="w-64 border-r border-panel-border bg-[#0a0a0e] flex flex-col justify-between py-6 shrink-0">
        <div>
          <div className="px-6 mb-8">
            <h1 className="text-xl font-bold text-accent-blue tracking-wide">Graph Engine</h1>
            <p className="text-xs text-gray-500 mt-1">V2.4 Stable</p>
          </div>
          <nav className="px-3 space-y-1">
            <div className="nav-item active">
              <FileJson size={18} /><span>Data Input</span>
            </div>
          </nav>
        </div>
        
        <div className="px-3 space-y-3">
          <button onClick={handleExportSVG} className="w-full py-2.5 px-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
            <Download size={16} /> Export SVG
          </button>

        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Global Header */}
        <header className="h-16 flex items-center justify-between px-8 absolute top-0 w-full z-10 pointer-events-none">
          <h2 className="text-accent-blue font-medium tracking-wide">Glacier Graph</h2>

        </header>

        {/* Content Area (Two Columns) */}
        <div className="flex-1 flex pt-16 h-full p-4 gap-4">
          
          {/* Left Column (Input & Metrics) */}
          <div className="w-[400px] flex flex-col gap-4 shrink-0 overflow-y-auto pr-2 pb-4">
            <MetricsPanel summary={result?.summary} />
            <JsonEditor 
              inputText={inputText} 
              setInputText={setInputText} 
              onSubmit={handleSubmit} 
              loading={loading}
              error={error} 
            />
            {result && <OutputDetails data={result} />}
          </div>

          {/* Right Column (Canvas) */}
          <div className="flex-1 glass-panel relative overflow-hidden flex items-center justify-center">
            {result ? (
              <GraphCanvas hierarchies={result.hierarchies} />
            ) : (
              <div className="text-gray-500 flex flex-col items-center gap-4">
                <Box size={48} className="opacity-20" />
                <p>Run analysis to visualize graph</p>
              </div>
            )}
          </div>
          
        </div>
      </main>
    </div>
  );
}

export default App;
