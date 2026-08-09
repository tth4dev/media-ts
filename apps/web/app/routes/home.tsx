import { Button, Card, CardContent, CardHeader, CardTitle } from '@mediats/ui';
import { Link } from 'react-router';

export function meta() {
  return [
    { title: 'MediaTS' },
    {
      name: 'description',
      content: 'A spec-driven workspace for agentic development.',
    },
  ];
}

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl items-center px-6 py-16">
      <Card className="w-full">
        <CardHeader>
          <p className="text-sm font-medium text-muted-foreground">MediaTS</p>
          <CardTitle>Build software from durable context.</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="max-w-2xl text-muted-foreground">
            Specifications, decisions, and verified change plans give people and
            agents a shared source of truth.
          </p>
          <Button render={<Link to="/workflow" />}>Explore the workflow</Button>
        </CardContent>
      </Card>
    </main>
  );
}
