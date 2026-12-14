/**
 * Lex - Policy-aware work continuity with receipts
 *
 * Main entry point for the unified Lex package.
 * The exact public package-path inventory is maintained in docs/PUBLIC_API.md
 * and enforced against package.json, built artifacts, and packed consumers by
 * scripts/verify-public-api.mjs. Undeclared source and dist paths are internal.
 */

// =============================================================================
// CORE TYPES (1.0.0 Contract)
// =============================================================================

// Frame types - the core episodic memory structure
export type {
  CallerProvenance,
  Frame,
  JsonValue,
  StatusSnapshot,
  SpendMetadata,
} from "./shared/types/frame.js";
export { FRAME_SCHEMA_VERSION, validateFrameMetadata } from "./shared/types/frame.js";

// Policy types - architectural boundary definitions
export type { Policy, PolicyModule, PolicyEdge } from "./shared/types/policy.js";
export { validatePolicyModule } from "./shared/types/policy.js";

// Policy Neighborhood types through legacy AtlasFrame names
export type { AtlasFrame, AtlasModuleData, AtlasEdge } from "./shared/atlas/types.js";

// Validation types - module ID validation results
export type {
  ValidationResult,
  ModuleIdError,
  ResolutionResult,
} from "./shared/types/validation.js";
export { ModuleNotFoundError } from "./shared/types/validation.js";

// Trusted runtime identity, authority, binding, and diagnostics contracts
export * from "./shared/runtime-scope/index.js";

// Markdown-authored, derived KnowledgeFrame contract and compiler
export * from "./knowledge/index.js";

// =============================================================================
// STORE API (1.0.0 Contract)
// =============================================================================

export {
  getDb,
  closeDb,
  saveFrame,
  getFrameById,
  searchFrames,
  getFramesByBranch,
  getFramesByJira,
  getFramesByModuleScope,
  getAllFrames,
  deleteFrame,
  getFrameCount,
} from "./memory/store/index.js";

// =============================================================================
// FRAME VALIDATION (1.0.0 Contract)
// =============================================================================

// Frame payload validation for external callers
export { validateFramePayload } from "./memory/validation/index.js";
export type {
  FrameValidationResult,
  FrameValidationError,
  FrameValidationWarning,
} from "./memory/validation/index.js";

// =============================================================================
// BATCH FRAME INGESTION (1.0.0 Contract)
// =============================================================================

// Batch Frame ingestion for external orchestrators
export { insertFramesBatch } from "./memory/batch.js";
export type {
  FrameInput,
  BatchOptions,
  BatchValidationError,
  BatchIngestionResult,
} from "./memory/batch.js";

// =============================================================================
// POLICY AND LEGACY ATLAS COMPATIBILITY HELPERS (1.0.0 Contract)
// =============================================================================

// Policy loading with precedence rules
export { loadPolicy, clearPolicyCache } from "./shared/policy/loader.js";

// Module ID validation with alias support
export { validateModuleIds } from "./shared/module_ids/validator.js";
export { resolveModuleId } from "./shared/aliases/resolver.js";

// Policy Neighborhood generation for token-efficient context
export { generateAtlasFrame } from "./shared/atlas/atlas-frame.js";
export { autoTuneRadius, estimateTokens } from "./shared/atlas/auto-tune.js";

// Frame Graph rebuild trigger API through legacy Atlas names (LEX-108)
export {
  triggerAtlasRebuild,
  onRebuildComplete,
  removeRebuildCallback,
  initAtlasRebuildManager,
  getAtlasRebuildManager,
  resetAtlasRebuildManager,
  AtlasRebuildManager,
  // Additive Frame Graph aliases (#808)
  triggerAtlasRebuild as triggerFrameGraphRebuild,
  initAtlasRebuildManager as initFrameGraphRebuildManager,
  getAtlasRebuildManager as getFrameGraphRebuildManager,
  resetAtlasRebuildManager as resetFrameGraphRebuildManager,
  AtlasRebuildManager as FrameGraphRebuildManager,
} from "./shared/atlas/trigger.js";
export type {
  RebuildResult,
  RebuildCallback,
  AtlasRebuildManagerConfig,
  RebuildResult as FrameGraphRebuildResult,
  RebuildCallback as FrameGraphRebuildCallback,
  AtlasRebuildManagerConfig as FrameGraphRebuildManagerConfig,
} from "./shared/atlas/trigger.js";
export {
  AtlasRebuildQueue as FrameGraphRebuildQueue,
  createAtlasRebuildQueue as createFrameGraphRebuildQueue,
} from "./shared/atlas/queue.js";
export type {
  AtlasRebuildCallbacks as FrameGraphRebuildCallbacks,
  AtlasRebuildQueueConfig as FrameGraphRebuildQueueConfig,
} from "./shared/atlas/queue.js";
export {
  rebuildAtlas as rebuildFrameGraph,
  type Atlas as FrameGraph,
  type AtlasNode as FrameGraphNode,
} from "./shared/atlas/rebuild.js";
export {
  validateAtlas as validateFrameGraph,
  type ValidationResult as FrameGraphValidationResult,
} from "./shared/atlas/validate.js";
