import { toBlob } from 'html-to-image';

export type ShareInput = {
  node: HTMLElement;
  title: string;
  text: string;
  url: string;
};

/**
 * Convert a DOM node to PNG and share via best available channel.
 * Priority:
 *   1. navigator.canShare({files}) — modern mobile
 *   2. navigator.share({title,text,url}) — desktop fallback
 *   3. download PNG + open X intent in new tab
 */
export async function shareResult(input: ShareInput): Promise<void> {
  const { node, title, text, url } = input;

  let blob: Blob | null = null;
  try {
    blob = await toBlob(node, { pixelRatio: 2, cacheBust: true });
  } catch (e) {
    console.warn('toBlob failed', e);
  }

  const nav = (globalThis as any).navigator ?? {};
  const file = blob ? new File([blob], 'fortune.png', { type: 'image/png' }) : null;

  // Path 1: file share
  if (file && typeof nav.canShare === 'function' && nav.canShare({ files: [file] }) && typeof nav.share === 'function') {
    try {
      await nav.share({ files: [file], title, text, url });
      return;
    } catch (e) {
      if ((e as Error)?.name === 'AbortError') return;
      // fall through
    }
  }

  // Path 2: text share
  if (typeof nav.share === 'function') {
    try {
      await nav.share({ title, text, url });
      return;
    } catch (e) {
      if ((e as Error)?.name === 'AbortError') return;
      // fall through
    }
  }

  // Path 3: download + X intent
  if (file) downloadFile(file);
  const intent = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
  if (typeof window !== 'undefined' && window.open) {
    window.open(intent, '_blank', 'noopener,noreferrer');
  }
}

function downloadFile(file: File): void {
  if (typeof document === 'undefined') return;
  if (typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') return;
  const url = URL.createObjectURL(file);
  const a = document.createElement('a');
  a.href = url;
  a.download = file.name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
