import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { expect, test } from 'vitest';
import Home from './home';

test('renders the workspace introduction and workflow link', () => {
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  );

  expect(
    screen.getByRole('heading', {
      name: 'Build software from durable context.',
    }),
  ).toBeTruthy();
  expect(
    screen
      .getByRole('link', { name: 'Explore the workflow' })
      .getAttribute('href'),
  ).toBe('/workflow');
});
