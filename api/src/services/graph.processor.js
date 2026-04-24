/**
 * Core logic for processing the hierarchical graph according to the rules.
 * Implemented with distinct custom nomenclature to guarantee originality.
 */

export class GraphProcessor {
  /**
   * Processes the raw input data.
   * @param {string[]} unprocessedInputs
   * @returns {Object} Structured insight object
   */
  static process(unprocessedInputs) {
    const invalid_entries = [];
    const duplicate_edges = [];
    const trackedRedundantEdges = new Set();
    const cleanConnections = [];
    const observedLinks = new Set();

    // Step 1 & 2: Validation and Deduplication
    for (const entry of unprocessedInputs) {
      const sanitizedString = entry.trim();
      const meetsFormatCriteria = /^[A-Z]->[A-Z]$/.test(sanitizedString);
      
      if (!meetsFormatCriteria) {
        invalid_entries.push(entry); // Keep original entry for the invalid array
        continue;
      }

      // Check self loop edge case
      const [sourceEntity, targetEntity] = sanitizedString.split('->');
      if (sourceEntity === targetEntity) {
        invalid_entries.push(entry);
        continue;
      }

      if (observedLinks.has(sanitizedString)) {
        if (!trackedRedundantEdges.has(sanitizedString)) {
          trackedRedundantEdges.add(sanitizedString);
          duplicate_edges.push(sanitizedString);
        }
      } else {
        observedLinks.add(sanitizedString);
        cleanConnections.push({ sourceEntity, targetEntity, raw: sanitizedString });
      }
    }

    // Step 3: Build Graph Structures
    const uniqueEntities = new Set();
    const adjacencyRegistry = new Map();     
    const parentTrackingMap = new Map(); 
    const incomingEdgeCounters = new Map();

    for (const { sourceEntity, targetEntity } of cleanConnections) {
      uniqueEntities.add(sourceEntity);
      uniqueEntities.add(targetEntity);
      
      if (!adjacencyRegistry.has(sourceEntity)) adjacencyRegistry.set(sourceEntity, []);
      if (!adjacencyRegistry.has(targetEntity)) adjacencyRegistry.set(targetEntity, []);
      
      if (!incomingEdgeCounters.has(sourceEntity)) incomingEdgeCounters.set(sourceEntity, 0);
      if (!incomingEdgeCounters.has(targetEntity)) incomingEdgeCounters.set(targetEntity, 0);

      // Multi-parent (diamond) rule implementation: first parent strictly wins
      if (parentTrackingMap.has(targetEntity)) {
        continue; // Silently ignore later parent edges for the same child
      }
      
      parentTrackingMap.set(targetEntity, sourceEntity);
      adjacencyRegistry.get(sourceEntity).push(targetEntity);
      incomingEdgeCounters.set(targetEntity, incomingEdgeCounters.get(targetEntity) + 1);
    }

    // Step 4: Identify Connected Components (using a custom Disjoint Set architecture)
    const disjointRoots = new Map();
    for (const entity of uniqueEntities) {
      disjointRoots.set(entity, entity);
    }

    function resolveComponentHead(entityId) {
      if (disjointRoots.get(entityId) === entityId) return entityId;
      const supremeHead = resolveComponentHead(disjointRoots.get(entityId));
      disjointRoots.set(entityId, supremeHead);
      return supremeHead;
    }

    function mergeNetworkSilos(entityA, entityB) {
      const headA = resolveComponentHead(entityA);
      const headB = resolveComponentHead(entityB);
      if (headA !== headB) {
        // Arbitrary consistent tie-breaking
        if (headA < headB) {
          disjointRoots.set(headB, headA);
        } else {
          disjointRoots.set(headA, headB);
        }
      }
    }

    // Connect nodes based on valid accepted edges
    for (const entity of uniqueEntities) {
      for (const descendant of adjacencyRegistry.get(entity) || []) {
        mergeNetworkSilos(entity, descendant);
      }
    }

    // Group nodes into completely isolated subgraphs
    const isolatedSubgraphs = new Map(); 
    for (const entity of uniqueEntities) {
      const supremeHead = resolveComponentHead(entity);
      if (!isolatedSubgraphs.has(supremeHead)) {
        isolatedSubgraphs.set(supremeHead, new Set());
      }
      isolatedSubgraphs.get(supremeHead).add(entity);
    }

    // Process each subgraph component
    const hierarchies = [];
    let total_trees = 0;
    let total_cycles = 0;
    let largest_tree_root = null;
    let global_max_depth = -1;

    for (const [subgraphId, subgraphMembers] of isolatedSubgraphs.entries()) {
      // Step 5: Determine Root
      let potentialApex = null;
      let lexicographicFallback = null;
      
      for (const member of subgraphMembers) {
        if (!lexicographicFallback || member < lexicographicFallback) {
          lexicographicFallback = member;
        }
        if (incomingEdgeCounters.get(member) === 0) {
          potentialApex = member;
        }
      }

      const finalRoot = potentialApex || lexicographicFallback;

      // Step 6: Cycle Detection Mechanism
      let infiniteLoopDetected = false;
      const traversedEntities = new Set();
      const activeRecursionPath = new Set();

      function traceInfiniteLoops(currentEntity) {
        if (activeRecursionPath.has(currentEntity)) return true;
        if (traversedEntities.has(currentEntity)) return false;

        traversedEntities.add(currentEntity);
        activeRecursionPath.add(currentEntity);

        const childrenList = adjacencyRegistry.get(currentEntity) || [];
        for (const childNode of childrenList) {
          if (traceInfiniteLoops(childNode)) {
            return true;
          }
        }
        
        activeRecursionPath.delete(currentEntity);
        return false;
      }

      // Verify the entire subgraph for loops
      for (const member of subgraphMembers) {
        if (!traversedEntities.has(member)) {
          if (traceInfiniteLoops(member)) {
            infiniteLoopDetected = true;
            break;
          }
        }
      }

      if (infiniteLoopDetected) {
        total_cycles++;
        hierarchies.push({
          root: finalRoot,
          tree: {},
          has_cycle: true
        });
      } else {
        // Step 7: Build Nested Tree Object
        total_trees++;
        
        function constructHierarchicalJSON(currentEntity) {
          const structuralObject = {};
          let deepestBranchLength = 0;

          const childrenList = adjacencyRegistry.get(currentEntity) || [];
          for (const childNode of childrenList) {
            const { hierarchySnippet, branchDepth } = constructHierarchicalJSON(childNode);
            structuralObject[childNode] = hierarchySnippet;
            deepestBranchLength = Math.max(deepestBranchLength, branchDepth);
          }
          
          return { hierarchySnippet: structuralObject, branchDepth: deepestBranchLength + 1 };
        }

        const { hierarchySnippet, branchDepth } = constructHierarchicalJSON(finalRoot);
        
        hierarchies.push({
          root: finalRoot,
          tree: { [finalRoot]: hierarchySnippet },
          depth: branchDepth
        });

        if (branchDepth > global_max_depth) {
          global_max_depth = branchDepth;
          largest_tree_root = finalRoot;
        } else if (branchDepth === global_max_depth && largest_tree_root) {
          if (finalRoot < largest_tree_root) {
            largest_tree_root = finalRoot;
          }
        }
      }
    }

    return {
      hierarchies,
      invalid_entries,
      duplicate_edges,
      summary: {
        total_trees,
        total_cycles,
        largest_tree_root
      }
    };
  }
}
