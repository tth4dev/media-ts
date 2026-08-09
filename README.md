# MediaTS

MediaTS is a pnpm and Turborepo monorepo for a React Router framework-mode application with server-side rendering and a spec-driven agent workflow.

## Prerequisites

- Node 24.19 LTS or newer
- pnpm 10.28 or newer

## Commands

- `pnpm install` installs the frozen workspace dependency graph.
- `pnpm dev` starts the web application through Turbo.
- `pnpm validate` runs formatting, linting, type checks, tests, and specification validation.
- `pnpm build` produces the SSR application build.
- `pnpm --filter apps-web start` serves the production build.

## Workspace layout

- The application workspace contains the React Router SSR app.
- The UI workspace contains owned Base UI-compatible shadcn-style components.
- The types workspace contains real cross-workspace contracts.
- Specifications, decisions, and change plans are the durable source of delivery context.

## Delivery workflow

Use Analyst → Architect → Planner → contributor approval → Developer → Tester → Reviewer → contributor final approval. The contributor must approve the proposed specification before architecture assessment or planning, approve the change plan before source edits, and give final approval after review before commit, merge, or release actions.

Start a feature with [Analyst](.github/agents/analyst.agent.md). Supply the goal, intended users, expected behavior, constraints, and known non-goals. For example: “Add a static contributor guide that explains the feature-delivery workflow for first-time contributors; retain SSR and existing UI components; do not add routes or change permissions.”

Agents are specialized workflow roles; reusable prompts are repeatable starting instructions; durable artifacts preserve delivery context in the repository. The artifacts are the feature specification, an ADR when a material decision is needed, and the approved change plan. Keep the specification in [specs](specs/active), decisions in [docs/decisions](docs/decisions), and plans in [changes](changes).

| Role                                           | Use and principal output                                                           | Boundary                                                      |
| ---------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| [Analyst](.github/agents/analyst.agent.md)     | Turns a request into a proposed specification with rules, criteria, and questions. | Does not edit application code, dependencies, CI, or ADRs.    |
| [Architect](.github/agents/architect.agent.md) | Assesses material architecture impact and records an ADR when needed.              | Escalates competing designs or boundary changes for approval. |
| [Planner](.github/agents/planner.agent.md)     | Produces a dependency-aware change plan and validation steps.                      | Does not implement; requires approval before implementation.  |
| [Developer](.github/agents/developer.agent.md) | Delivers scoped code, focused tests, and validation evidence.                      | Does not change protected boundaries without approval.        |
| [Tester](.github/agents/tester.agent.md)       | Independently maps acceptance criteria to evidence and coverage gaps.              | May edit tests only; does not rewrite application behavior.   |
| [Reviewer](.github/agents/reviewer.agent.md)   | Performs a read-only final review and reports severity-ranked findings.            | Does not modify files.                                        |

Use [Analyze Feature](.github/prompts/analyze-feature.prompt.md) with Analyst, [Plan Change](.github/prompts/plan-change.prompt.md) with Planner, and [Review Change](.github/prompts/review-change.prompt.md) with Reviewer. Give Architect, Developer, and Tester direct instructions appropriate to their stages.

Route unanswered requirements to Analyst, architecture questions to Architect, plan issues to Planner, defects to Developer, and missing test evidence to Tester. Route each review finding to the responsible stage; do not bypass an approval gate. Link each change plan to its active specification and run validation before review.

## Boundaries

Azure services, Azure DevOps, Azure MCP, Azure credentials, and Azure pipeline or deployment configuration are intentionally excluded.
