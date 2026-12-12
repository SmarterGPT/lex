import { test } from "node:test";
import assert from "node:assert/strict";
import { createProgram } from "../../../src/shared/cli/index.js";
import { canonicalMcpToolName } from "../../../src/shared/runtime-scope/capabilities.js";
import * as atlasBarrel from "../../../src/shared/atlas/index.js";

test("CLI exposes code-index alias while retaining code-atlas (#807)", () => {
  const program = createProgram();
  const cmd = program.commands.find((c) => c.name() === "code-atlas");
  assert.ok(cmd, "expected code-atlas command to be registered");
  assert.ok(cmd.aliases().includes("code-index"), "expected code-index CLI alias");
});

test("MCP tool normalization maps code_index and lex_code_index to atlas_analyze (#807)", () => {
  assert.strictEqual(canonicalMcpToolName("code_index"), "atlas_analyze");
  assert.strictEqual(canonicalMcpToolName("lex_code_index"), "atlas_analyze");
  assert.strictEqual(canonicalMcpToolName("code_atlas"), "atlas_analyze");
  assert.strictEqual(canonicalMcpToolName("lex_code_atlas"), "atlas_analyze");
  assert.strictEqual(canonicalMcpToolName("atlas_analyze"), "atlas_analyze");
});

test("Code Index schema aliases match legacy CodeUnit exports identically (#807)", () => {
  assert.strictEqual(atlasBarrel.CodeIndexUnitSchema, atlasBarrel.CodeUnitSchema);
  assert.strictEqual(atlasBarrel.CodeIndexUnitKindSchema, atlasBarrel.CodeUnitKindSchema);
  assert.strictEqual(atlasBarrel.CodeIndexUnitSpanSchema, atlasBarrel.CodeUnitSpanSchema);
  assert.strictEqual(atlasBarrel.parseCodeIndexUnit, atlasBarrel.parseCodeUnit);
  assert.strictEqual(atlasBarrel.validateCodeIndexUnit, atlasBarrel.validateCodeUnit);
});
