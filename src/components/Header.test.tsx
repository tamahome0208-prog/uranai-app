import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import Header from './Header';

describe('Header', () => {
  it('renders app title and 3 nav links', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    );
    expect(screen.getByText('うらない')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /タロット/ })).toHaveAttribute('href', '/tarot');
    expect(screen.getByRole('link', { name: /星座/ })).toHaveAttribute('href', '/horoscope');
    expect(screen.getByRole('link', { name: /東洋/ })).toHaveAttribute('href', '/shichu');
  });
});
