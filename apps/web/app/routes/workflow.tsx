import { Card, CardContent, CardHeader, CardTitle } from '@mediats/ui';

const stages = [
  {
    name: 'Analyst',
    useWhen: 'Start here when a feature idea needs clear requirements.',
    output:
      'A proposed specification with business rules, acceptance criteria, and open questions.',
    boundary: 'Does not edit application code, dependencies, CI, or ADRs.',
  },
  {
    name: 'Architect',
    useWhen:
      'Assess material architecture impact after the specification is approved.',
    output: 'An ADR or architecture documentation when a decision is needed.',
    boundary:
      'Escalates competing viable designs or boundary changes for approval.',
  },
  {
    name: 'Planner',
    useWhen:
      'Turn approved requirements and decisions into implementation work.',
    output: 'A dependency-aware change plan with validation steps.',
    boundary:
      'Does not implement code; requires human approval before implementation.',
  },
  {
    name: 'Developer',
    useWhen: 'Implement an approved change plan.',
    output:
      'Scoped code, focused tests, validation evidence, and residual risk.',
    boundary:
      'Does not change dependencies, CI, deployment, agent configuration, or architecture without approval.',
  },
  {
    name: 'Tester',
    useWhen: 'Independently verify acceptance criteria and test evidence.',
    output: 'Coverage evidence and identified gaps.',
    boundary: 'May edit tests only and does not rewrite application behavior.',
  },
  {
    name: 'Reviewer',
    useWhen: 'Perform the final independent review after testing.',
    output:
      'Severity-ranked findings for compliance, SSR, accessibility, security, and maintainability.',
    boundary: 'Is read-only and does not modify files.',
  },
];

export function meta() {
  return [{ title: 'Workflow | MediaTS' }];
}

export default function Workflow() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-16 pt-24 lg:pt-16">
      <h1 className="text-3xl font-semibold tracking-tight">
        Delivery workflow
      </h1>
      <p className="mt-3 max-w-3xl text-muted-foreground">
        Turn a feature request into durable, reviewable repository artifacts.
        Contributor approvals separate analysis, implementation, and final
        delivery decisions.
      </p>
      <section className="mt-8 rounded-xl border border-primary/20 bg-primary/5 p-5">
        <h2 className="font-semibold">Feature lifecycle</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Analyst creates a proposed specification.</li>
          <li>
            <strong className="text-foreground">
              Contributor approval: specification.
            </strong>{' '}
            Architect assesses material decisions when needed, then Planner
            creates the change plan.
          </li>
          <li>
            <strong className="text-foreground">
              Contributor approval: change plan.
            </strong>{' '}
            Developer implements only the approved scope.
          </li>
          <li>
            Tester verifies evidence and Reviewer performs a read-only review.
          </li>
          <li>
            <strong className="text-foreground">
              Contributor final approval.
            </strong>{' '}
            Approve before commit, merge, or release actions.
          </li>
        </ol>
      </section>
      <section className="mt-8">
        <h2 className="text-xl font-semibold">Start with a complete request</h2>
        <p className="mt-2 text-muted-foreground">
          Begin with Analyst and provide enough context to create a useful
          specification.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          <li>Goal</li>
          <li>Intended users</li>
          <li>Expected behavior</li>
          <li>Constraints</li>
          <li>Known non-goals</li>
        </ul>
        <Card className="mt-4">
          <CardHeader>
            <CardTitle>Example initial request</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Add a static contributor guide that helps first-time contributors
              understand the feature-delivery workflow. It is for contributors
              using this repository, must render through SSR and reuse existing
              UI components, and does not change workflow permissions or add a
              new route.
            </p>
          </CardContent>
        </Card>
      </section>
      <section className="mt-8">
        <h2 className="text-xl font-semibold">Know the workflow tools</h2>
        <dl className="mt-3 grid gap-4 md:grid-cols-3">
          <div>
            <dt className="font-medium">Agents</dt>
            <dd className="mt-1 text-sm text-muted-foreground">
              Specialized roles that perform a defined stage of delivery work.
            </dd>
          </div>
          <div>
            <dt className="font-medium">Reusable prompts</dt>
            <dd className="mt-1 text-sm text-muted-foreground">
              Repeatable starting instructions for a matching role.
            </dd>
          </div>
          <div>
            <dt className="font-medium">Durable artifacts</dt>
            <dd className="mt-1 text-sm text-muted-foreground">
              Repository records: a specification, ADR, and change plan.
            </dd>
          </div>
        </dl>
        <h3 className="mt-6 font-semibold">Reusable prompts</h3>
        <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
          <li>
            <strong className="text-foreground">Analyze Feature</strong> starts
            Analyst work.
          </li>
          <li>
            <strong className="text-foreground">Plan Change</strong> starts
            Planner work.
          </li>
          <li>
            <strong className="text-foreground">Review Change</strong> starts
            Reviewer work.
          </li>
          <li>
            Give Architect, Developer, and Tester direct instructions for their
            stage.
          </li>
        </ul>
      </section>
      <section className="mt-8">
        <h2 className="text-xl font-semibold">Agent reference</h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stages.map((stage, index) => (
            <li key={stage.name}>
              <Card>
                <CardHeader>
                  <p className="text-sm text-muted-foreground">
                    Stage {index + 1}
                  </p>
                  <CardTitle>{stage.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">Use when:</strong>{' '}
                    {stage.useWhen}
                  </p>
                  <p className="mt-3 text-xs font-medium text-foreground">
                    Produces: {stage.output}
                  </p>
                  <p className="mt-3 text-xs text-muted-foreground">
                    <strong className="text-foreground">Boundary:</strong>{' '}
                    {stage.boundary}
                  </p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ol>
      </section>
      <section className="mt-8">
        <h2 className="text-xl font-semibold">When work needs to go back</h2>
        <p className="mt-2 text-muted-foreground">
          Return findings to the stage responsible for resolving them instead of
          bypassing an approval gate.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          <li>Ambiguous requirements return to Analyst.</li>
          <li>Architecture questions return to Architect.</li>
          <li>Plan issues return to Planner.</li>
          <li>Defects return to Developer.</li>
          <li>Missing test evidence returns to Tester.</li>
          <li>Reviewer findings return to the responsible stage above.</li>
        </ul>
      </section>
    </main>
  );
}
