// Tuning parameters for laying out automata. Values come from empirical adjustments to balance compactness with readability.
const AutomataLayoutConfig = {
  FONT_SIZE_PX: 14,
  MIN_NODE_SPACING: 40,
  LABEL_SPACING_MULTIPLIER: 8,
  SPACING_PER_NODE: 10,
  SPACING_PER_SELFLOOP: 20,
  WIDTH_BASE: 150,
  WIDTH_PER_NODE: 100,
  HEIGHT_BASE: 161.72,
  HEIGHT_EXP_FACTOR: 0.86,
  SELF_LOOP_HEIGHT: 18,
  MAX_HEIGHT: 1000,
  MAX_WIDTH: 1000,
  THRESHOLDS: {
    SMALL: 6,
    MEDIUM: 10,
    LARGE: 30
  },
  LAYOUTS: {
    SMALL: {
      type: 'hierarchical',
      direction: 'UD',
      nodeSpacing: 140,
      levelSeparation: 180,
      physics: false,
      edges: {
        smooth: { type: "curvedCW", roundness: 0.2 }
      }
    },
    MEDIUM: {
      type: 'hierarchical',
      direction: 'UD',
      nodeSpacing: 100,
      levelSeparation: 140,
      physics: false,
      edges: {
        smooth: { type: "curvedCW", roundness: 0.15 }
      }
    },
    LARGE: {
      type: 'physics',
      physics: {
        enabled: true,
        solver: "repulsion",
        repulsion: {
          nodeDistance: 200,
          springLength: 80,
          springConstant: 0.03,
          damping: 0.2
        },
        stabilization: {
          iterations: 100,
          updateInterval: 50,
          fit: true
        },
        timestep: 0.35,
        adaptiveTimestep: true
      },
      edges: {
        smooth: {
          enabled: true,
          type: 'continuous',
          roundness: 0.2
        }
      },
      interaction: {
        hideEdgesOnDrag: true,
        hideNodesOnDrag: false
      }
    }
  },
  NODE_STYLE: {
    shape: "ellipse",
    font: { size: 14, face: "Tahoma" }
  }
};

function generateLayoutParameters(automaton) {
  const nodeCount    = automaton.locations.length;
  const maxSelfLoops = calculateMaxSelfLoops(automaton);
  const strategy     = determineLayoutStrategy(nodeCount);
  const config       = AutomataLayoutConfig.LAYOUTS[strategy];

  const maxLabelLen = automaton.locations
    .map(loc => (loc.name||"").length)
    .reduce((a, b) => Math.max(a, b), 0);

  const visOptions = generateVisOptions(strategy, config, maxLabelLen, nodeCount, maxSelfLoops);

  const containerDimensions = calculateContainerDimensions(nodeCount, maxSelfLoops);

  const extraSpacing = maxLabelLen * AutomataLayoutConfig.LABEL_SPACING_MULTIPLIER;
  const bump         = extraSpacing * 0.2;
  containerDimensions.width  += bump;

  return {
    strategy,
    nodeCount,
    maxSelfLoops,
    visOptions,
    containerDimensions,
    config
  };
}

function determineLayoutStrategy(nodeCount) {
  if (nodeCount <= AutomataLayoutConfig.THRESHOLDS.SMALL) {
    return 'SMALL';
  } else if (nodeCount <= AutomataLayoutConfig.THRESHOLDS.MEDIUM) {
    return 'MEDIUM';
  } else {
    return 'LARGE';
  }
}

function calculateMaxSelfLoops(automaton) {
  const selfLoopTracker = {};
  automaton.edges.forEach(edge => {
    if (edge.from === edge.to) {
      selfLoopTracker[edge.from] = (selfLoopTracker[edge.from] || 0) + 1;
    }
  });
  return Math.max(...Object.values(selfLoopTracker), 0);
}

function generateVisOptions(strategy, config, maxLabelLen, nodeCount, maxSelfLoops) {
  const opts = {
    interaction: {
      dragNodes: true,
      selectConnectedEdges: false
    },
    nodes: {
      ...AutomataLayoutConfig.NODE_STYLE
    },
    edges: {
      arrows: { to: { enabled: true, scaleFactor: 0.8 } },
      ...config.edges
    }
  };

  if (config.type === 'hierarchical') {
    const labelSpacing = maxLabelLen * AutomataLayoutConfig.LABEL_SPACING_MULTIPLIER;
    const nodeSpacing = nodeCount * AutomataLayoutConfig.SPACING_PER_NODE;
    const selfLoopSpacing = maxSelfLoops * AutomataLayoutConfig.SPACING_PER_SELFLOOP;
    
    let totalNodeSpacing = config.nodeSpacing + labelSpacing + nodeSpacing + selfLoopSpacing;
    totalNodeSpacing = Math.max(totalNodeSpacing, AutomataLayoutConfig.MIN_NODE_SPACING);

    opts.layout = {
      hierarchical: {
        direction:            config.direction,
        sortMethod:           "directed",
        nodeSpacing:          totalNodeSpacing,
        levelSeparation:      config.levelSeparation,
        blockShifting:        true,
        edgeMinimization:     true,
        parentCentralization: true
      }
    };
    opts.physics = { enabled: config.physics };
  } else {
    const nodeSpacing = nodeCount * AutomataLayoutConfig.SPACING_PER_NODE;
    const selfLoopSpacing = maxSelfLoops * AutomataLayoutConfig.SPACING_PER_SELFLOOP;
    const adjustedDistance = config.physics.repulsion.nodeDistance + nodeSpacing + selfLoopSpacing;
    
    opts.layout  = {};
    opts.physics = {
      ...config.physics,
      repulsion: {
        ...config.physics.repulsion,
        nodeDistance: adjustedDistance
      }
    };
  }

  return opts;
}

function calculateContainerDimensions(nodeCount, maxSelfLoops) {
 return {
   width: Math.min(1000, AutomataLayoutConfig.WIDTH_BASE + nodeCount * AutomataLayoutConfig.WIDTH_PER_NODE),
   height: Math.min(1000, AutomataLayoutConfig.HEIGHT_BASE + Math.pow(2, nodeCount) * AutomataLayoutConfig.HEIGHT_EXP_FACTOR + maxSelfLoops * AutomataLayoutConfig.SELF_LOOP_HEIGHT)
 };
}

function getLayoutInfo(automaton) {
  const params = generateLayoutParameters(automaton);
  return {
    automatonName: automaton.name,
    strategy:      params.strategy,
    nodeCount:     params.nodeCount,
    maxSelfLoops:  params.maxSelfLoops,
    containerSize: params.containerDimensions,
    layoutType:    params.config.type
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    AutomataLayoutConfig,
    generateLayoutParameters,
    getLayoutInfo
  };
}
if (typeof window !== 'undefined') {
  window.AutomataLayoutConfig     = AutomataLayoutConfig;
  window.generateLayoutParameters = generateLayoutParameters;
  window.getLayoutInfo            = getLayoutInfo;
}
