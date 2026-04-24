import React, { useMemo, useState } from 'react';
import { ZoomIn, ZoomOut, Maximize, ChevronLeft, ChevronRight } from 'lucide-react';

export default function GraphCanvas({ hierarchies }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Parse the current graph
  const layout = useMemo(() => {
    if (!hierarchies || hierarchies.length === 0) return { nodes: [], edges: [] };
    
    const nodes = [];
    const edges = [];
    const hierarchy = hierarchies[currentIndex];
    const { root, tree, has_cycle } = hierarchy;
    
    // Position root in the upper middle
    const startX = 400; // arbitrary center
    const startY = 100;
    
    if (has_cycle) {
      nodes.push({ id: `${root}_cycle`, label: root, x: startX, y: startY + 100, type: 'cycle' });
      edges.push({ id: `e_${root}_cycle`, source: { x: startX, y: startY + 100 }, target: { x: startX + 50, y: startY + 100 }, cycle: true });
      return { nodes, edges };
    }
    
    // Recursive layout for tree
    const traverse = (nodeLabel, depth, treeObj, parentPos, currentX) => {
      const x = currentX;
      const y = depth * 150 + startY;
      
      nodes.push({ id: nodeLabel, label: nodeLabel, x, y, type: depth === 0 ? 'primary' : 'module' });
      
      if (parentPos) {
        edges.push({
          id: `e_${parentPos.id}_${nodeLabel}`,
          source: { x: parentPos.x, y: parentPos.y + 20 },
          target: { x, y: y - 20 }
        });
      }
      
      const children = Object.keys(treeObj || {});
      if (children.length === 0) {
        return currentX + 150; // Return the next available X slot
      } else {
        let nextX = currentX;
        children.forEach(child => {
          nextX = traverse(child, depth + 1, treeObj[child], { id: nodeLabel, x, y }, nextX);
        });
        return nextX;
      }
    };
    
    traverse(root, 0, tree[root] || {}, null, startX);
    
    return { nodes, edges };
  }, [hierarchies, currentIndex]);

  const drawBezier = (x1, y1, x2, y2) => {
    const midY = (y1 + y2) / 2;
    return `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
  };

  const handlePrev = () => {
    setCurrentIndex(prev => (prev > 0 ? prev - 1 : hierarchies.length - 1));
  };

  const handleNext = () => {
    setCurrentIndex(prev => (prev < hierarchies.length - 1 ? prev + 1 : 0));
  };

  if (!hierarchies || hierarchies.length === 0) return null;

  return (
    <div className="w-full h-full relative group flex flex-col">
      {/* Top Controls */}
      <div className="absolute top-4 right-4 flex bg-black/40 border border-white/10 rounded-lg overflow-hidden backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <button className="p-2 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"><ZoomIn size={16} /></button>
        <button className="p-2 hover:bg-white/10 text-gray-400 hover:text-white transition-colors border-l border-white/10"><ZoomOut size={16} /></button>
        <button className="p-2 hover:bg-white/10 text-gray-400 hover:text-white transition-colors border-l border-white/10"><Maximize size={16} /></button>
      </div>

      {/* Canvas */}
      <div className="flex-1 relative overflow-hidden">
        <svg id="graph-svg-export" width="100%" height="100%" className="absolute inset-0" style={{ backgroundColor: '#0B0C10' }}>
          {layout.edges.map(edge => {
            if (edge.cycle) {
              return (
                <path 
                  key={edge.id}
                  d={`M ${edge.source.x + 30} ${edge.source.y} C ${edge.source.x + 100} ${edge.source.y - 100}, ${edge.source.x + 100} ${edge.source.y + 100}, ${edge.source.x + 30} ${edge.source.y + 20}`}
                  fill="none"
                  stroke="#ff3b6a"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  className="opacity-60"
                />
              );
            }
            return (
              <path 
                key={edge.id}
                d={drawBezier(edge.source.x, edge.source.y, edge.target.x, edge.target.y)}
                fill="none"
                stroke="#4A90E2"
                strokeWidth="2"
                className="opacity-40"
              />
            );
          })}

          {layout.nodes.map(node => (
            <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
              {node.type === 'primary' && (
                <rect x="-60" y="-30" width="120" height="60" rx="8" fill="rgba(74, 144, 226, 0.2)" filter="blur(15px)" />
              )}
              {node.type === 'cycle' && (
                <rect x="-60" y="-30" width="120" height="60" rx="8" fill="rgba(255, 59, 106, 0.2)" filter="blur(15px)" />
              )}
              <rect 
                x="-60" y="-25" 
                width="120" height="50" 
                rx="8" 
                fill="#14161e" 
                stroke={node.type === 'cycle' ? '#ff3b6a' : (node.type === 'primary' ? '#4A90E2' : 'rgba(255,255,255,0.1)')} 
                strokeWidth="1.5"
              />
              <text x="0" y="-5" textAnchor="middle" fill="#6b7280" fontSize="8" fontWeight="bold" letterSpacing="1">
                {node.type.toUpperCase()}
              </text>
              <text x="0" y="10" textAnchor="middle" fill="#f3f4f6" fontSize="12" fontWeight="600">
                Node {node.label}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* Pagination Bar */}
      {hierarchies.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center bg-black/50 border border-white/10 rounded-full overflow-hidden backdrop-blur-md shadow-lg z-10">
          <button 
            onClick={handlePrev}
            className="p-3 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="px-6 py-2 text-sm font-medium tracking-wide">
            Graph <span className="text-accent-blue">{currentIndex + 1}</span> of {hierarchies.length}
          </div>
          <button 
            onClick={handleNext}
            className="p-3 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
