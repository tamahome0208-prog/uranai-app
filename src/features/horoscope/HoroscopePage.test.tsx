import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import HoroscopePage from './HoroscopePage';

vi.mock('../../lib/shareImage', () => ({
  shareResult: vi.fn(async () => undefined),
}));

describe('HoroscopePage', () => {
  it('shows 12 zodiac options initially', () => {
    render(<HoroscopePage />);
    expect(screen.getByText(/星座を選/)).toBeInTheDocument();
    expect(screen.getAllByRole('button').length).toBeGreaterThanOrEqual(12);
  });

  it('shows result after picking a sign', () => {
    render(<HoroscopePage />);
    fireEvent.click(screen.getByRole('button', { name: /しし座/ }));
    expect(screen.getByText(/星座占い結果/)).toBeInTheDocument();
    expect(screen.getByText(/総合運/)).toBeInTheDocument();
  });
});
