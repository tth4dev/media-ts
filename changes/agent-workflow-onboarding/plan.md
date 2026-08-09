---
spec: agent-workflow-onboarding
status: implemented
---

# Onboard contributors to the agent delivery workflow

## Linked context

- Specification: [agent workflow onboarding](../../specs/active/agent-workflow-onboarding.md)
- [ADR 0002: Source-owned components on Base UI](../../docs/decisions/0002-base-ui-shadcn.md) — retain `@mediats/ui` and Base UI-compatible shared primitives; do not add Radix UI.
- [ADR 0003: Node SSR deployment contract](../../docs/decisions/0003-node-ssr.md) — keep the workflow guide static and server-renderable in the React Router framework route.
- [ADR 0004: Agent and secrets boundaries](../../docs/decisions/0004-agent-security-boundaries.md) — document least-privilege roles, approval gates, and safe request examples without sensitive data.
- [ADR 0005: No Azure integration](../../docs/decisions/0005-no-azure.md) — do not suggest or introduce prohibited Azure services, configuration, credentials, or workflows.

## Scope and intended file impact

| File                                                                                 | Intended change                                                                                                                                                                                                                                                                                                      |
| ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [apps/web/app/routes/workflow.tsx](../../apps/web/app/routes/workflow.tsx)           | Expand the existing `/workflow` guide with the complete lifecycle, request checklist and safe example, artifact terminology, prompt-to-role mapping, per-agent outputs and boundaries, approval gates, and finding-routing guidance. Preserve the current route, static SSR-safe rendering, and shared `Card` usage. |
| [apps/web/app/routes/workflow.test.tsx](../../apps/web/app/routes/workflow.test.tsx) | Add focused route-render tests for the ordered workflow, approval gates, request information, reusable prompt mappings, and recovery guidance. This is a new test file.                                                                                                                                              |
| [README.md](../../README.md)                                                         | Expand the durable delivery-workflow documentation with equivalent concise guidance and relative references to the existing agent and reusable-prompt definitions. Preserve the current setup, command, and boundary documentation.                                                                                  |

No route configuration, root layout, sidebar navigation, dependencies, shared UI components, agent/prompt definitions, specifications, decisions, CI, or deployment files are in scope. Before editing, the Developer must re-read the listed files and incorporate any intervening user changes rather than replacing their content.

## Ordered implementation tasks

1. **Reconfirm current workflow sources before editing.** Read the linked specification and ADRs, then verify the current definitions in `.github/agents/*.agent.md` and `.github/prompts/*.prompt.md`. Treat them as the source of truth for agent boundaries and prompt names; do not modify them. Record any changed terminology that requires the guide copy to be adjusted.
2. **Expand the static application workflow guide.** In [apps/web/app/routes/workflow.tsx](../../apps/web/app/routes/workflow.tsx), retain the existing page and navigation availability while adding semantic, accessible sections that:
   - present the exact lifecycle: Analyst → Architect → Planner → contributor approval → Developer → Tester → Reviewer → contributor final approval;
   - visually and textually distinguish specification approval, plan approval, and final approval without relying on color alone;
   - state the minimum initial-request details (goal, users, expected behavior, constraints, and non-goals) and include a repository-safe example with no credentials, personal or production data, or Azure references;
   - distinguish agents, reusable prompts, and durable artifacts (specification, ADR, and change plan);
   - map `Analyze Feature` to Analyst, `Plan Change` to Planner, and `Review Change` to Reviewer, and state that Architect, Developer, and Tester receive direct instructions;
   - describe when each of the six agents is used, what it produces, and its boundary; and
   - explain how ambiguous requirements, architecture questions, plan issues, defects, missing test evidence, and review findings return to Analyst, Architect, Planner, Developer, or Tester respectively.
     Keep content as static JSX and reuse existing `@mediats/ui` primitives only where presentation containers are needed; add no loaders, client data fetching, or unnecessary state.
3. **Add durable repository guidance.** Update [README.md](../../README.md) after the application wording is settled. Provide an equivalent concise workflow reference, including the sequence, request checklist, artifacts, approval gates, role/prompt guidance, and routing of findings. Link to the existing `.github/agents` and `.github/prompts` definitions rather than duplicating mutable operational instructions. Preserve explicit no-Azure and validation guidance.
4. **Add focused guide-content tests.** Create [apps/web/app/routes/workflow.test.tsx](../../apps/web/app/routes/workflow.test.tsx), following the existing route-test setup. Render the route and assert representative user-visible content for the complete sequence, at least the specification and plan approval gates, initial request information, all three reusable prompt mappings, and a finding-return path. Favor accessible role/name queries and avoid asserting implementation-only CSS or card structure.
5. **Review scope and perform validation.** Compare the implementation with every acceptance criterion in the linked specification. Confirm that no prohibited files or dependency changes were made, no sensitive/Azure content appears, and the route remains SSR-safe. Run the required commands below and retain their results for Tester and Reviewer.

## Validation evidence required

Run from the repository root after implementation:

1. `pnpm --filter apps-web test` — executes the existing and new focused route tests.
2. `pnpm validate` — verifies formatting, lint, type checking, all tests, and specification metadata.
3. `pnpm build` — produces the React Router Node-compatible SSR build.

Manual verification:

- Load `/workflow` through the normal application navigation and confirm the content is available in the existing desktop sidebar and mobile dialog navigation without navigation changes.
- Inspect the rendered heading hierarchy, ordered lifecycle, approval labels, links/references, and text contrast so sequence and approval gates remain understandable with keyboard and assistive technology.
- Confirm the static route renders without browser-only data access or client-only fetching, and that the example and all guidance omit credentials, personal data, production data, and Azure references.

## Review notes and residual risks

- The guide intentionally references existing agent and prompt files, but role wording can drift when those source definitions change. Future changes to `.github/agents` or `.github/prompts` should review both the workflow route and README as part of the same change.
- Documentation tests establish discoverability of representative content, not the factual correctness of all future agent definitions; Reviewer should compare the final copy against the then-current source definitions.
- This is a documentation-only, static-content update with no migration or rollout mechanism. The remaining usability risk is content density for first-time contributors; keep the route structured with concise semantic sections and verify it manually at narrow and wide viewports.

## Approval gate

**Human approval was received before Developer implementation began.** The implementation stayed within the approved source, test, documentation, and plan scope.

## Implementation evidence

- Re-read the linked specification, ADRs, agent definitions, and reusable prompt definitions before implementation; their terminology matched the guide copy.
- `pnpm --filter apps-web test` passed: 3 test files and 4 tests passed, including the new workflow guide tests.
- `pnpm build` passed and produced the React Router Node-compatible SSR build.
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm validate:specs` passed. The approved files also passed a targeted Prettier check.
- `pnpm validate` was run but stopped at the repository-wide Prettier check because unrelated pre-existing working-tree files remain unformatted: `.github/instructions/clean-code.instructions.md`, `apps/web/app/components/app-sidebar.tsx`, `apps/web/app/root.tsx`, `apps/web/app/routes.ts`, `apps/web/app/routes/home.tsx`, `apps/web/app/routes/monorepo.test.tsx`, `apps/web/app/routes/monorepo.tsx`, and `specs/active/agent-workflow-onboarding.md`.
