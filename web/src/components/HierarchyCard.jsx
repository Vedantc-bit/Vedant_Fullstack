import React from 'react';

// Recursive component to render tree nodes
const TreeNode = ({ nodeLabel, childrenObj, isRoot = false }) => {
  const childrenKeys = Object.keys(childrenObj || {});
  
  return (
    <li className={`tree-node ${isRoot ? 'tree-root' : ''}`}>
      <span className="node-label">{nodeLabel}</span>
      {childrenKeys.length > 0 && (
        <ul style={{ paddingLeft: 0, margin: 0 }}>
          {childrenKeys.map(childKey => (
            <TreeNode key={childKey} nodeLabel={childKey} childrenObj={childrenObj[childKey]} />
          ))}
        </ul>
      )}
    </li>
  );
};

export function HierarchyCard({ hierarchy }) {
  const { root, tree, depth, has_cycle } = hierarchy;

  return (
    <div className="card fade-in" style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--accent-color)' }}>
          Root: {root}
        </h3>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {has_cycle ? (
            <span className="badge error">Cycle Detected</span>
          ) : (
            <>
              <span className="badge success">Valid Tree</span>
              <span className="badge info">Depth: {depth}</span>
            </>
          )}
        </div>
      </div>
      
      <div className="tree-container" style={{ flexGrow: 1 }}>
        {!has_cycle && Object.keys(tree).length > 0 ? (
          <ul className="tree-root" style={{ padding: 0, margin: 0 }}>
            {/* The top level object has the root as the key */}
            {Object.keys(tree).map(key => (
              <TreeNode key={key} nodeLabel={key} childrenObj={tree[key]} isRoot={true} />
            ))}
          </ul>
        ) : (
          <div style={{ color: 'var(--text-secondary)', fontStyle: 'italic', opacity: 0.7 }}>
            {has_cycle ? "Cannot render pure cycle." : "Empty Tree"}
          </div>
        )}
      </div>
    </div>
  );
}
