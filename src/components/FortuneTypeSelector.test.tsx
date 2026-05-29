import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import FortuneTypeSelector from './FortuneTypeSelector';

describe('FortuneTypeSelector', () => {
  it('shows 3 fortune cards as links', () => {
    render(
      <MemoryRouter>
        <FortuneTypeSelector />
      </MemoryRouter>,
    );
    const tarot = screen.getByRole('link', { name: /タロット/ });
    const horo = screen.getByRole('link', { name: /星座/ });
    const shichu = screen.getByRole('link', { name: /東洋/ });
    expect(tarot).toHaveAttribute('href', '/tarot');
    expect(horo).toHaveAttribute('href', '/horoscope');
    expect(shichu).toHaveAttribute('href', '/shichu');
  });
});
