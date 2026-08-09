---
spec: in-app-guides
status: completed
---

# Add in-app guides

## Scope

Add documentation routes and an accessible responsive sidebar to the web application.

## Tasks

- [x] Add Base UI dialog-backed responsive navigation.
- [x] Add monorepo guide route.
- [x] Expand the agentic workflow route.
- [x] Verify type checks, tests, and production build.

## Validation evidence

- `pnpm validate` passed with two web route tests.
- `pnpm build` passed and emitted SSR bundles for overview, monorepo, and workflow routes.
- Verified mobile dialog navigation opens and closes after route selection; verified desktop sidebar at a 1440px viewport.
