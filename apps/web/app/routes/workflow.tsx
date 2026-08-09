import { Card, CardContent, CardHeader, CardTitle } from '@mediats/ui';

const stages = ['Analyze', 'Architect', 'Plan', 'Implement', 'Test', 'Review'];

export function meta() {
  return [{ title: 'Workflow | MediaTS' }];
}

export default function Workflow() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">
        Delivery workflow
      </h1>
      <p className="mt-3 text-muted-foreground">
        Human approval gates separate analysis, implementation, and merge
        decisions.
      </p>
      <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stages.map((stage, index) => (
          <li key={stage}>
            <Card>
              <CardHeader>
                <p className="text-sm text-muted-foreground">
                  Stage {index + 1}
                </p>
                <CardTitle>{stage}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Record durable evidence before advancing this stage.
                </p>
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>
    </main>
  );
}
