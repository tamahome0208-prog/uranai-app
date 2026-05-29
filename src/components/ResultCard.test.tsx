import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { createRef } from 'react';
import ResultCard from './ResultCard';

describe('ResultCard', () => {
  it('renders title, children and footer brand', () => {
    render(
      <ResultCard title="タロット結果">
        <p>テスト本文</p>
      </ResultCard>,
    );
    expect(screen.getByText('タロット結果')).toBeInTheDocument();
    expect(screen.getByText('テスト本文')).toBeInTheDocument();
    expect(screen.getByText(/うらない/)).toBeInTheDocument();
  });

  it('attaches the forwarded ref to the card root', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <ResultCard ref={ref} title="t">
        <span>x</span>
      </ResultCard>,
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
