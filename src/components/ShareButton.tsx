import { RefObject, useState } from 'react';
import { shareResult } from '../lib/shareImage';

type Props = {
  targetRef: RefObject<HTMLElement>;
  title: string;
  text: string;
  url: string;
};

export default function ShareButton({ targetRef, title, text, url }: Props) {
  const [busy, setBusy] = useState(false);

  async function onClick() {
    if (!targetRef.current) return;
    setBusy(true);
    try {
      await shareResult({ node: targetRef.current, title, text, url });
    } catch (e) {
      console.error(e);
      alert('シェアに失敗しました。お使いの環境では画像保存に対応していない可能性があります。');
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      onClick={onClick}
      disabled={busy}
      className="mt-4 mx-auto block px-6 py-3 rounded-full bg-coral text-white font-bold shadow-soft transition-transform hover:scale-105 active:scale-95 disabled:opacity-60"
    >
      {busy ? '準備中…' : '🌸 結果をシェア'}
    </button>
  );
}
