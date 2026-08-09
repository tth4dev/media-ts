# MediaTS agent instructions

- Use pnpm workspaces and root scripts; do not run package-manager commands that create another lockfile.
- React Router runs in framework mode with SSR. Keep server-only code in route loaders, actions, or explicitly server-safe modules.
- Reuse `@mediats/ui` components and Base UI primitives. Do not add Radix UI.
- Follow the repository clean-code instructions: favor small cohesive modules, intention-revealing names, explicit boundaries, and the simplest implementation that meets the approved scope.
- Read the linked specification, change plan, and relevant ADR before changing behavior.
- Keep each change scoped. Do not add dependencies, alter CI, deployment, or agent configuration without explicit approval.
- Run the relevant lint, typecheck, test, and validation commands before completion, and report the results.
- Never put credentials, tokens, personal data, or production data in code, specs, prompts, logs, or tests.
- Azure services, Azure DevOps, Azure MCP, Azure credentials, and Azure pipeline/deployment configuration are prohibited in this repository.
