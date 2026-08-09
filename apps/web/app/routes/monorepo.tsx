import { Card, CardContent, CardHeader, CardTitle } from '@mediats/ui';

const areas = [
  {
    title: 'Application workspace',
    path: 'apps/web',
    description:
      'The React Router framework-mode application. Routes, loaders, actions, SSR configuration, and application tests live here.',
  },
  {
    title: 'Shared packages',
    path: 'packages/ui and packages/types',
    description:
      'Owned Base UI-compatible components and genuinely cross-workspace TypeScript contracts. Import packages through their public exports.',
  },
  {
    title: 'Delivery context',
    path: 'specs, docs/decisions, and changes',
    description:
      'Specifications describe behavior, ADRs record decisions, and change plans connect approved context to implementation and evidence.',
  },
  {
    title: 'Automation',
    path: 'tooling and .github',
    description:
      'Contains metadata validation, CI, dependency updates, Copilot instructions, scoped instructions, agents, prompts, and skills.',
  },
];

const commands = [
  ['pnpm dev', 'Start the Vite development server through Turbo.'],
  [
    'pnpm validate',
    'Run formatting, linting, type checks, tests, and specification metadata validation.',
  ],
  [
    'pnpm build',
    'Create the Node-compatible React Router SSR production build.',
  ],
  ['pnpm --filter apps-web start', 'Serve the built SSR application.'],
];

export function meta() {
  return [{ title: 'Monorepo guide | MediaTS' }];
}

export default function Monorepo() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-16 pt-24 lg:pt-16">
      <h1 className="text-3xl font-semibold tracking-tight">
        How the monorepo works
      </h1>
      <p className="mt-3 max-w-3xl text-muted-foreground">
        MediaTS uses pnpm workspaces for dependencies and Turborepo for
        dependency-aware tasks and caching. The root package is the single entry
        point for development and quality commands.
      </p>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Repository map</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {areas.map((area) => (
            <Card key={area.title}>
              <CardHeader>
                <p className="font-mono text-xs text-muted-foreground">
                  {area.path}
                </p>
                <CardTitle>{area.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">
                  {area.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Daily commands</h2>
        <dl className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-card">
          {commands.map(([command, description]) => (
            <div
              className="grid gap-1 p-4 sm:grid-cols-[15rem_1fr] sm:gap-6"
              key={command}
            >
              <dt className="font-mono text-sm font-medium">{command}</dt>
              <dd className="text-sm leading-6 text-muted-foreground">
                {description}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-10 rounded-xl border border-slate-200 bg-card p-6">
        <h2 className="text-xl font-semibold">Working safely</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
          <li>
            Run package management from the repository root and keep the single
            pnpm lockfile committed.
          </li>
          <li>
            Reuse the UI package for shared interaction patterns and avoid Radix
            UI.
          </li>
          <li>
            Keep browser-only APIs out of SSR loaders, actions, and server
            execution paths.
          </li>
          <li>
            Do not add Azure services, configuration, credentials, or
            integrations.
          </li>
        </ul>
      </section>
    </main>
  );
}
