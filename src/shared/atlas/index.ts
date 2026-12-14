/**
 * Legacy Atlas compatibility barrel
 *
 * This module currently combines Policy Neighborhood, Frame Graph, and Code Index
 * surfaces. New code should use those conceptual names while preserving these exports.
 */

// Export types
export type {
  Policy,
  PolicyModule,
  Graph,
  AtlasFrame,
  AtlasModuleData,
  AtlasEdge,
} from "./types.js";

// Export graph utilities
export { buildPolicyGraph, getNeighbors } from "./graph.js";

// Export fold radius algorithm
export { computeFoldRadius } from "./fold-radius.js";

// Export Policy Neighborhood generation through legacy AtlasFrame names
export { generateAtlasFrame } from "./atlas-frame.js";

// Export cache utilities
export {
  AtlasFrameCache,
  getCache,
  setEnableCache,
  resetCache,
  getCacheStats,
  type CacheStats,
} from "./cache.js";

// Export auto-tuning utilities
export { estimateTokens, autoTuneRadius, estimateTokensBeforeGeneration } from "./auto-tune.js";

// Export Frame Graph rebuild queue through legacy Atlas names (LEX-108)
export {
  AtlasRebuildQueue,
  createAtlasRebuildQueue,
  type AtlasRebuildCallbacks,
  type AtlasRebuildQueueConfig,
} from "./queue.js";

// Additive Frame Graph queue aliases (#808)
export {
  AtlasRebuildQueue as FrameGraphRebuildQueue,
  createAtlasRebuildQueue as createFrameGraphRebuildQueue,
  type AtlasRebuildCallbacks as FrameGraphRebuildCallbacks,
  type AtlasRebuildQueueConfig as FrameGraphRebuildQueueConfig,
} from "./queue.js";

// Export Frame Graph rebuild trigger API through legacy Atlas names (LEX-108)
export {
  AtlasRebuildManager,
  initAtlasRebuildManager,
  getAtlasRebuildManager,
  triggerAtlasRebuild,
  onRebuildComplete,
  removeRebuildCallback,
  resetAtlasRebuildManager,
  type RebuildResult,
  type RebuildCallback,
  type AtlasRebuildManagerConfig,
} from "./trigger.js";

// Additive Frame Graph manager/trigger aliases (#808)
export {
  AtlasRebuildManager as FrameGraphRebuildManager,
  initAtlasRebuildManager as initFrameGraphRebuildManager,
  getAtlasRebuildManager as getFrameGraphRebuildManager,
  triggerAtlasRebuild as triggerFrameGraphRebuild,
  resetAtlasRebuildManager as resetFrameGraphRebuildManager,
  type RebuildResult as FrameGraphRebuildResult,
  type RebuildCallback as FrameGraphRebuildCallback,
  type AtlasRebuildManagerConfig as FrameGraphRebuildManagerConfig,
} from "./trigger.js";

// Export Frame Graph rebuild and validation utilities (legacy + additive Frame Graph aliases, #808)
export {
  rebuildAtlas,
  rebuildAtlas as rebuildFrameGraph,
  type Atlas,
  type Atlas as FrameGraph,
  type AtlasNode,
  type AtlasNode as FrameGraphNode,
} from "./rebuild.js";
export {
  validateAtlas,
  validateAtlas as validateFrameGraph,
  checkReachability,
  type ValidationResult,
  type ValidationResult as FrameGraphValidationResult,
} from "./validate.js";

// Export Code Index schemas through legacy Code Atlas names (Layer 0)
export {
  CodeUnitSchema,
  CodeUnitKindSchema,
  CodeUnitSpanSchema,
  parseCodeUnit,
  validateCodeUnit,
  type CodeUnit,
  type CodeUnitKind,
  type CodeUnitSpan,
} from "../../atlas/schemas/index.js";
