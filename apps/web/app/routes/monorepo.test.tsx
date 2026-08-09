import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import Monorepo from './monorepo';

test('documents root commands and the Azure exclusion boundary', () => {
  render(<Monorepo />);

  expect(screen.getByText('pnpm validate')).toBeTruthy();
  expect(screen.getByText(/Do not add Azure services/i)).toBeTruthy();
});
