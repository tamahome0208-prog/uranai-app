import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { createRef } from 'react';
import ShareButton from './ShareButton';

vi.mock('../lib/shareImage', () => ({
  shareResult: vi.fn(async () => undefined),
}));

import { shareResult } from '../lib/shareImage';

describe('ShareButton', () => {
  it('calls shareResult with targetRef node on click', async () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <>
        <div ref={ref}>content</div>
        <ShareButton targetRef={ref} title="t" text="x" url="https://e.com/" />
      </>,
    );
    const btn = screen.getByRole('button', { name: /シェア/ });
    fireEvent.click(btn);
    await Promise.resolve();
    expect(shareResult).toHaveBeenCalled();
    const arg = (shareResult as any).mock.calls[0][0];
    expect(arg.node).toBe(ref.current);
    expect(arg.title).toBe('t');
  });
});
