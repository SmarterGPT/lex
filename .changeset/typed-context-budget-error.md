---
"@smartergpt/lex": minor
---

Throw a typed `ContextBudgetTooSmallError` (`CONTEXT_BUDGET_TOO_SMALL`) when `--max-tokens` cannot
fit the required context envelope. It carries the requested budget, the computed minimum for that
exact request, and a bounded `retryHint`; `lex context --json` emits the structured error. The
operation still fails, and unrelated errors keep their existing wrapping.
