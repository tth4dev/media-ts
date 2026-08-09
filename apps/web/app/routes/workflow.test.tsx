import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import Workflow from './workflow';

afterEach(cleanup);

test('renders the ordered feature lifecycle and contributor approval gates', () => {
  render(<Workflow />);

  const lifecycle = screen.getByRole('heading', {
    name: 'Feature lifecycle',
  }).parentElement?.textContent;

  expect(lifecycle).toMatch(
    /Analyst[\s\S]*Contributor approval: specification\.[\s\S]*Architect[\s\S]*Planner[\s\S]*Contributor approval: change plan\.[\s\S]*Developer[\s\S]*Tester[\s\S]*Reviewer[\s\S]*Contributor final approval\./,
  );
  expect(screen.getByText('Contributor approval: specification.')).toBeTruthy();
  expect(screen.getByText('Contributor approval: change plan.')).toBeTruthy();
  expect(screen.getByText('Contributor final approval.')).toBeTruthy();
});

test('explains the initial request information and safe example', () => {
  render(<Workflow />);

  expect(screen.getByText('Begin with Analyst', { exact: false })).toBeTruthy();
  expect(screen.getByText('Goal')).toBeTruthy();
  expect(screen.getByText('Intended users')).toBeTruthy();
  expect(screen.getByText('Expected behavior')).toBeTruthy();
  expect(screen.getByText('Constraints')).toBeTruthy();
  expect(screen.getByText('Known non-goals')).toBeTruthy();
  expect(screen.getByText('Example initial request')).toBeTruthy();
  expect(
    screen.getByText('Add a static contributor guide', { exact: false }),
  ).toBeTruthy();
});

test('explains reusable prompt mappings, agent roles, and finding routing', () => {
  const { getByText } = render(<Workflow />);
  const getAgentDetail = (detail: string) =>
    getByText(
      (_, element) =>
        element?.tagName === 'P' && element.textContent === detail,
    );

  expect(getByText('Analyze Feature').parentElement?.textContent).toContain(
    'starts Analyst work.',
  );
  expect(getByText('Plan Change').parentElement?.textContent).toContain(
    'starts Planner work.',
  );
  expect(getByText('Review Change').parentElement?.textContent).toContain(
    'starts Reviewer work.',
  );
  expect(
    getByText('Give Architect, Developer, and Tester direct instructions', {
      exact: false,
    }),
  ).toBeTruthy();
  for (const agent of [
    'Analyst',
    'Architect',
    'Planner',
    'Developer',
    'Tester',
    'Reviewer',
  ]) {
    expect(screen.getByRole('heading', { name: agent })).toBeTruthy();
  }
  const agentDetails: Array<[output: string, boundary: string]> = [
    [
      'Produces: A proposed specification with business rules, acceptance criteria, and open questions.',
      'Boundary: Does not edit application code, dependencies, CI, or ADRs.',
    ],
    [
      'Produces: An ADR or architecture documentation when a decision is needed.',
      'Boundary: Escalates competing viable designs or boundary changes for approval.',
    ],
    [
      'Produces: A dependency-aware change plan with validation steps.',
      'Boundary: Does not implement code; requires human approval before implementation.',
    ],
    [
      'Produces: Scoped code, focused tests, validation evidence, and residual risk.',
      'Boundary: Does not change dependencies, CI, deployment, agent configuration, or architecture without approval.',
    ],
    [
      'Produces: Coverage evidence and identified gaps.',
      'Boundary: May edit tests only and does not rewrite application behavior.',
    ],
    [
      'Produces: Severity-ranked findings for compliance, SSR, accessibility, security, and maintainability.',
      'Boundary: Is read-only and does not modify files.',
    ],
  ];

  for (const [output, boundary] of agentDetails) {
    expect(getAgentDetail(output)).toBeTruthy();
    expect(getAgentDetail(boundary)).toBeTruthy();
  }
  expect(getByText('Ambiguous requirements return to Analyst.')).toBeTruthy();
  expect(getByText('Architecture questions return to Architect.')).toBeTruthy();
  expect(getByText('Plan issues return to Planner.')).toBeTruthy();
  expect(getByText('Defects return to Developer.')).toBeTruthy();
  expect(getByText('Missing test evidence returns to Tester.')).toBeTruthy();
  expect(
    getByText('Reviewer findings return to the responsible stage above.'),
  ).toBeTruthy();
});
