import { test } from "node:test";
import assert from "node:assert/strict";
import * as root from "../../../src/index.js";
import * as atlasBarrel from "../../../src/shared/atlas/index.js";
import type {
  FrameGraph,
  FrameGraphNode,
  FrameGraphValidationResult,
  FrameGraphRebuildQueueConfig,
  FrameGraphRebuildManagerConfig,
} from "../../../src/index.js";

test("Frame Graph aliases in @smartergpt/lex/atlas match legacy Atlas symbols identically (#808)", () => {
  assert.strictEqual(atlasBarrel.rebuildFrameGraph, atlasBarrel.rebuildAtlas);
  assert.strictEqual(atlasBarrel.validateFrameGraph, atlasBarrel.validateAtlas);
  assert.strictEqual(atlasBarrel.FrameGraphRebuildQueue, atlasBarrel.AtlasRebuildQueue);
  assert.strictEqual(atlasBarrel.createFrameGraphRebuildQueue, atlasBarrel.createAtlasRebuildQueue);
  assert.strictEqual(atlasBarrel.FrameGraphRebuildManager, atlasBarrel.AtlasRebuildManager);
  assert.strictEqual(atlasBarrel.initFrameGraphRebuildManager, atlasBarrel.initAtlasRebuildManager);
  assert.strictEqual(atlasBarrel.getFrameGraphRebuildManager, atlasBarrel.getAtlasRebuildManager);
  assert.strictEqual(atlasBarrel.triggerFrameGraphRebuild, atlasBarrel.triggerAtlasRebuild);
  assert.strictEqual(
    atlasBarrel.resetFrameGraphRebuildManager,
    atlasBarrel.resetAtlasRebuildManager
  );
});

test("Frame Graph aliases on root entrypoint match legacy Atlas symbols (#808)", () => {
  assert.strictEqual(root.FrameGraphRebuildManager, root.AtlasRebuildManager);
  assert.strictEqual(root.initFrameGraphRebuildManager, root.initAtlasRebuildManager);
  assert.strictEqual(root.getFrameGraphRebuildManager, root.getAtlasRebuildManager);
  assert.strictEqual(root.triggerFrameGraphRebuild, root.triggerAtlasRebuild);
  assert.strictEqual(root.resetFrameGraphRebuildManager, root.resetAtlasRebuildManager);
  assert.strictEqual(root.rebuildFrameGraph, atlasBarrel.rebuildAtlas);
  assert.strictEqual(root.validateFrameGraph, atlasBarrel.validateAtlas);
  assert.strictEqual(root.FrameGraphRebuildQueue, atlasBarrel.AtlasRebuildQueue);
  assert.strictEqual(root.createFrameGraphRebuildQueue, atlasBarrel.createAtlasRebuildQueue);

  // Type-level check that aliased types remain assignable and usable.
  const emptyGraph: FrameGraph = root.rebuildFrameGraph([]);
  const validation: FrameGraphValidationResult = root.validateFrameGraph(emptyGraph);
  const sampleNode: FrameGraphNode | undefined = emptyGraph.nodes.values().next().value;
  const _queueCfg: FrameGraphRebuildQueueConfig = { debounceMs: 50 };
  const _mgrCfg: FrameGraphRebuildManagerConfig = { debounceMs: 50 };
  assert.strictEqual(sampleNode, undefined);
  assert.strictEqual(validation.valid, true);
  assert.ok(_queueCfg && _mgrCfg);
});
