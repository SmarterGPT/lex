import { test } from "node:test";
import assert from "node:assert/strict";
import { createProgram } from "../../../src/shared/cli/index.js";
import {
  canonicalMcpToolName,
  capabilitiesForCliInvocation,
  isDeprecatedMcpToolAlias,
  trustedCliOperationFromArgv,
} from "../../../src/shared/runtime-scope/capabilities.js";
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

test("trusted CLI authorization resolves code-index to the code-atlas operation (#807)", () => {
  assert.strictEqual(trustedCliOperationFromArgv(["node", "lex", "code-index"]), "code-atlas");
  assert.strictEqual(
    trustedCliOperationFromArgv(["node", "lex", "--json", "code-index", "--repo", "."]),
    "code-atlas"
  );
  assert.deepStrictEqual(
    capabilitiesForCliInvocation(["node", "lex", "code-index"]),
    capabilitiesForCliInvocation(["node", "lex", "code-atlas"])
  );
});

test("Code Index MCP names are not reported as deprecated aliases (#807)", () => {
  assert.strictEqual(isDeprecatedMcpToolAlias("code_index"), false);
  assert.strictEqual(isDeprecatedMcpToolAlias("lex_code_index"), false);
  assert.strictEqual(isDeprecatedMcpToolAlias("code_atlas"), true);
  assert.strictEqual(isDeprecatedMcpToolAlias("lex_code_atlas"), true);
  assert.strictEqual(isDeprecatedMcpToolAlias("atlas_analyze"), false);
});
