# Plan: Mandatory Sequence Diagram for the Plan Agent

## 1. Chosen Approach & Rationale
Introduce a new field `extraPrompt` to the `Agent.Info` schema. The system prompt assembly in `packages/opencode/src/session/llm/request.ts` will be updated to append this `extraPrompt` to the existing prompt (whether it was provided by the agent or the default provider).

* **Rationale**: This approach preserves the existing behavior where `agent.prompt` is used for full-replacement (as seen in the `ask` agent), avoiding side effects on existing agents. It provides a clean, additive hook specifically for the "Plan" agent to inject its mandatory Mermaid/diagram instruction without needing to duplicate the entire provider system prompt.
* **Trade-off**: Requires a small change to the core `Agent.Info` schema and `request.ts`, but it is the most architecturally sound way to support additive instructions while respecting the established "replacement" semantics of the `prompt` field.

## 2. Files to Change
- `packages/opencode/src/agent/agent.ts`: Add `extraPrompt: Schema.optional(Schema.String)` to `Info` schema. Add `// kilocode_change` marker.
- `packages/opencode/src/session/llm/request.ts`: Update prompt assembly logic to append `input.agent.extraPrompt` if present. Add `// kilocode_change` marker.
- `packages/opencode/src/agent/prompt/plan.txt`: Create new file containing the Mermaid requirement instruction.
- `packages/opencode/src/kilocode/agent/index.ts`: 
    - Import `PROMPT_PLAN` from `../../agent/prompt/plan.txt`.
    - In `patchAgents`, for the `plan` agent, set `extraPrompt` (instead of `prompt`) using the same Mermaid/CLI gating logic as the `ask` agent.
- `packages/opencode/test/kilocode/system-prompt.test.ts`: Add tests for the Plan agent's diagram guidance.

## 3. Verbatim Prompt Text
- **Mermaid instruction (for vscode/jetbrains)**:
  `Always include a Mermaid sequenceDiagram illustrating the planned functionality/execution flow in your plan. In sequence diagrams, never place a semicolon (;) inside note or message text; use a comma or dash instead.`
- **Plain-text instruction (for CLI)**:
  `Always include a plain-text or ASCII diagram illustrating the planned functionality/execution flow in your plan. The CLI cannot render Mermaid diagrams.`

## 4. Test Plan
In `packages/opencode/test/kilocode/system-prompt.test.ts`, add:
- `describe("Plan diagram guidance")`
  - `test("includes Mermaid instruction for vscode/jetbrains")`: Verify the `plan` agent prompt contains the Mermaid string when the client is `vscode` or `jetbrains`.
  - `test("includes plain-text instruction for CLI")`: Verify the `plan` agent prompt contains the plain-text string when the client is not a Mermaid-capable client.

## 5. Verification Commands
- `cd packages/opencode && bun test ./test/kilocode/system-prompt.test.ts`
- `cd packages/opencode && bun run typecheck`
- `bun run script/check-opencode-annotations.ts --worktree` (from repo root)

## 6. Risks & Open Questions
- **Risk**: Modifying `Agent.Info` and `request.ts` affects the core session logic, but using a new field `extraPrompt` minimizes the impact on existing agent configurations.
- **Risk**: Ensuring `kilocode_change` markers are correctly applied to allow smooth upstream merges.
