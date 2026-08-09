import { Card, CardContent, CardHeader, CardTitle } from '@mediats/ui';

const stages = [
  {
    name: 'Analyst',
    responsibility:
      'Turns a request into a specification, business rules, acceptance criteria, and open questions.',
    output: 'Proposed feature specification',
  },
  {
    name: 'Architect',
    responsibility:
      'Assesses boundaries and records material technical decisions.',
    output: 'ADR when needed',
  },
  {
    name: 'Planner',
    responsibility:
      'Breaks approved context into narrow, dependency-aware tasks and validation steps.',
    output: 'Change plan',
  },
  {
    name: 'Developer',
    responsibility:
      'Implements only the approved plan scope and reports validation evidence.',
    output: 'Code and focused tests',
  },
  {
    name: 'Tester',
    responsibility:
      'Independently maps acceptance criteria to evidence and identifies gaps.',
    output: 'Coverage findings',
  },
  {
    name: 'Reviewer',
    responsibility:
      'Performs a read-only architecture, SSR, accessibility, and security review.',
    output: 'Severity-ranked findings',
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
        The workflow turns chat context into reviewable repository artifacts.
        Human approval gates separate analysis, implementation, and merge
        decisions.
      </p>
      <section className="mt-8 rounded-xl border border-primary/20 bg-primary/5 p-5">
        <h2 className="font-semibold">How to run a feature</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
          <li>
            Start with the Analyst agent or the analyze-feature prompt to create
            a proposed specification.
          </li>
          <li>
            Use Architect and Planner to add decisions and an executable change
            plan.
          </li>
          <li>
            Approve the plan before allowing the Developer agent to edit code.
          </li>
          <li>
            Use Tester and Reviewer independently, then approve the recorded
            evidence before a pull request.
          </li>
        </ol>
      </section>
      <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
                  {stage.responsibility}
                </p>
                <p className="mt-3 text-xs font-medium text-foreground">
                  Produces: {stage.output}
                </p>
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>
    </main>
  );
}
