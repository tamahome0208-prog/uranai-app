import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import TarotPage from './TarotPage';

vi.mock('../../lib/shareImage', () => ({
  shareResult: vi.fn(async () => undefined),
}));

describe('TarotPage', () => {
  it('shows theme selection initially', () => {
    render(<TarotPage />);
    expect(screen.getByText(/テーマを選/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /総合/ })).toBeInTheDocument();
  });

  it('navigates to spread selection after picking theme', () => {
    render(<TarotPage />);
    fireEvent.click(screen.getByRole('button', { name: /総合/ }));
    expect(screen.getByText(/スプレッドを選/)).toBeInTheDocument();
  });

  it('shows result after picking spread', () => {
    render(<TarotPage />);
    fireEvent.click(screen.getByRole('button', { name: /総合/ }));
    fireEvent.click(screen.getByRole('button', { name: /1枚引き/ }));
    expect(screen.getByText(/タロット結果/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /シェア/ })).toBeInTheDocument();
  });
});
