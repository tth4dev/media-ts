---
id: agent-workflow-onboarding
status: active
---

# Agent workflow onboarding guide

## Outcome

Make the repository’s feature-delivery workflow understandable to a first-time contributor by expanding durable documentation and the in-app workflow guide. The guidance explains what information to provide for a feature request, when to select each agent, when to use each reusable prompt, the required approval gates, and how to resume work when an issue is found.

## Non-goals

- Change the agent sequence, agent permissions, prompt behavior, or repository governance.
- Add a new agent, prompt, dependency, route, or external service.
- Teach general React, TypeScript, Git, or product-management practices beyond what is needed to use this repository workflow.
- Permit Azure services, Azure DevOps, Azure MCP, Azure credentials, or Azure pipeline or deployment configuration.

## User flows and business rules

1. A contributor with a new feature idea can find a concise end-to-end workflow in the application and repository documentation.
2. Before implementation, the contributor starts with Analyst and provides the outcome, intended users, expected behavior, constraints, and known non-goals.
3. The contributor reviews and explicitly approves the proposed specification before architecture assessment or planning proceeds.
4. Architect is used only to assess material architectural impact and document decisions when needed; a feature covered by existing decisions does not require a new ADR.
5. Planner creates the linked implementation plan, and the contributor explicitly approves it before Developer edits source code.
6. Tester independently verifies acceptance criteria and tests, while Reviewer performs a read-only final review.
7. Findings return work to the appropriate responsible stage: requirements to Analyst, architecture to Architect, planning to Planner, defects to Developer, and missing evidence to Tester.
8. The contributor retains the final approval before commit, merge, or release actions.

## Requirements

- R-001: Expand the existing in-app workflow guide with a plain-language explanation of the complete feature lifecycle: Analyst → Architect → Planner → contributor approval → Developer → Tester → Reviewer → contributor approval.
- R-002: Explain the minimum information a contributor should supply when requesting a feature: goal, users, expected behavior, constraints, and non-goals.
- R-003: Include a practical, repository-safe example of an initial feature request without credentials, personal data, production data, or prohibited Azure references.
- R-004: Explain the distinction between an agent, a reusable prompt, and durable delivery artifacts (specification, ADR, and change plan).
- R-005: Provide a clear per-agent reference that states when to use Analyst, Architect, Planner, Developer, Tester, and Reviewer, including each agent’s principal output and boundary.
- R-006: Identify reusable prompts and their matching roles: Analyze Feature with Analyst, Plan Change with Planner, and Review Change with Reviewer. Explain that direct instructions are appropriate for Architect, Developer, and Tester.
- R-007: Identify the required human approval gates: approval of the specification, approval of the change plan, and final approval after review.
- R-008: Explain how to route review findings or unanswered questions back to the appropriate workflow stage.
- R-009: Add matching durable repository documentation so the guidance remains discoverable outside the application.
- R-010: Preserve the current React Router framework-mode SSR boundary and shared Base UI component approach when modifying the application guide.

## Acceptance criteria

- [ ] The application’s workflow guide states the ordered agent sequence and visibly distinguishes the two contributor approval gates.
- [ ] A first-time contributor can identify the initial feature-request information, the appropriate starting agent, and an example request from the application guide.
- [ ] The application guide explains when to use every defined agent, what it produces, and what it must not do.
- [ ] The application guide distinguishes reusable prompts from agents and maps every existing reusable prompt to its matching role.
- [ ] The application guide explains how to proceed after ambiguous requirements or review findings.
- [ ] Durable repository documentation contains equivalent workflow guidance and links or references the relevant agent and prompt definitions.
- [ ] The application guide remains available from the existing navigation and renders correctly through SSR.
- [ ] Existing workflow content remains accurate: no Azure integration is suggested, and no agent is described as able to bypass the specification or plan approval gates.
- [ ] Focused tests cover newly introduced user-visible guide content or behavior, and existing validation passes.

## Accessibility and performance

- Use semantic headings, ordered lists for sequences, and descriptive labels so the workflow can be understood with keyboard and assistive technology.
- Preserve sufficient visual hierarchy for approval gates, agent roles, and prompt mappings without relying on color alone.
- Keep the guide content server-renderable and avoid introducing client-only data fetching or unnecessary client state.

## Affected areas and test plan

- Update the existing workflow route and reuse existing shared UI primitives where presentation changes are required.
- Add or update repository documentation in an appropriate durable documentation location.
- Update focused route tests to verify the principal workflow, approval-gate, and prompt-mapping content.
- Run the relevant root validation and production build commands from the approved change plan.

## Rollout, risk, and open questions

- Rollout: documentation-only content update with no data migration or feature flag.
- Risk: guidance can become inaccurate if agent or prompt definitions change; implementation should reference the current repository assets and avoid duplicating mutable operational details unnecessarily.
- Open questions: none. The existing workflow, agents, prompts, and application workflow route define the required scope.
