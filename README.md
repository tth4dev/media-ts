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

Use Analyst → Architect → Planner → human approval → Developer → Tester → Reviewer → human approval. Link each change plan to an active specification and run validation before review.

## Boundaries

Azure services, Azure DevOps, Azure MCP, Azure credentials, and Azure pipeline or deployment configuration are intentionally excluded.
