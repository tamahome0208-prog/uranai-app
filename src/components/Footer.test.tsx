import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Footer from './Footer';

describe('Footer', () => {
  it('displays entertainment disclaimer', () => {
    render(<Footer />);
    expect(screen.getByText(/エンターテインメント/)).toBeInTheDocument();
  });
});
