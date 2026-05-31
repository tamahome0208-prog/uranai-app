import { describe, it, expect, vi, beforeEach } from 'vitest';
import { shareResult } from './shareImage';

vi.mock('html-to-image', () => ({
  toBlob: vi.fn(async () => new Blob(['png'], { type: 'image/png' })),
}));

describe('shareResult', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    // reset navigator
    (globalThis as any).navigator = {};
  });

  it('uses navigator.share with files when canShare(files) is true', async () => {
    const shareMock = vi.fn(async () => undefined);
    (globalThis as any).navigator = {
      canShare: (data: any) => Array.isArray(data?.files),
      share: shareMock,
    };
    const node = document.createElement('div');
    await shareResult({ node, title: 't', text: 'x', url: 'https://e.com/' });
    expect(shareMock).toHaveBeenCalledOnce();
    const arg = (shareMock.mock.calls[0] as any[])[0];
    expect(arg.files).toHaveLength(1);
    expect(arg.title).toBe('t');
  });

  it('falls back to text share when canShare(files) is false but share exists', async () => {
    const shareMock = vi.fn(async () => undefined);
    (globalThis as any).navigator = {
      canShare: () => false,
      share: shareMock,
    };
    const node = document.createElement('div');
    await shareResult({ node, title: 't', text: 'x', url: 'https://e.com/' });
    expect(shareMock).toHaveBeenCalledWith({ title: 't', text: 'x', url: 'https://e.com/' });
  });

  it('opens X intent + downloads image when share unavailable', async () => {
    const openMock = vi.fn();
    (globalThis as any).window = { ...(globalThis as any).window, open: openMock };
    (globalThis as any).navigator = {};
    const node = document.createElement('div');
    await shareResult({ node, title: 't', text: 'x', url: 'https://e.com/' });
    expect(openMock).toHaveBeenCalledOnce();
    const url = openMock.mock.calls[0][0] as string;
    expect(url).toContain('https://twitter.com/intent/tweet');
    expect(url).toContain(encodeURIComponent('https://e.com/'));
  });
});
