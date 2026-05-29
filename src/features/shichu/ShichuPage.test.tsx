import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ShichuPage from './ShichuPage';

vi.mock('../../lib/shareImage', () => ({
  shareResult: vi.fn(async () => undefined),
}));

describe('ShichuPage', () => {
  it('shows birthdate input initially', () => {
    render(<ShichuPage />);
    expect(screen.getByLabelText(/生年月日/)).toBeInTheDocument();
  });

  it('占う button disabled without birthdate', () => {
    render(<ShichuPage />);
    expect(screen.getByRole('button', { name: /占う/ })).toBeDisabled();
  });

  it('shows result after valid input + 占う', () => {
    render(<ShichuPage />);
    const input = screen.getByLabelText(/生年月日/) as HTMLInputElement;
    fireEvent.change(input, { target: { value: '2000-01-01' } });
    fireEvent.click(screen.getByRole('button', { name: /占う/ }));
    expect(screen.getByText(/東洋占い結果/)).toBeInTheDocument();
  });

  it('shows error for future date', () => {
    render(<ShichuPage />);
    const input = screen.getByLabelText(/生年月日/) as HTMLInputElement;
    fireEvent.change(input, { target: { value: '2199-01-01' } });
    expect(screen.getByText(/未来/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /占う/ })).toBeDisabled();
  });
});
