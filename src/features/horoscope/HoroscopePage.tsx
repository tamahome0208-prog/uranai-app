import { useMemo, useRef, useState } from 'react';
import ResultCard from '../../components/ResultCard';
import ShareButton from '../../components/ShareButton';
import { ZodiacSign, ZODIAC_LIST } from './horoscope.data';
import { forSign } from './horoscopeLogic';

function Stars({ n }: { n: 1 | 2 | 3 | 4 | 5 }) {
  return <span aria-label={`${n}つ星`}>{'★'.repeat(n)}{'☆'.repeat(5 - n)}</span>;
}

export default function HoroscopePage() {
  const [sign, setSign] = useState<ZodiacSign | null>(null);
  const today = useMemo(() => new Date(), []);
  const result = useMemo(() => (sign ? forSign(sign, today) : null), [sign, today]);
  const resultRef = useRef<HTMLDivElement>(null);
  const signInfo = sign ? ZODIAC_LIST.find((z) => z.sign === sign)! : null;

  if (!sign || !result || !signInfo) {
    return (
      <section className="max-w-3xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-center mb-6">星座を選んでね ⭐</h2>
        <div className="grid grid-cols-3 md:grid-cols-4 gap-3 max-w-md mx-auto">
          {ZODIAC_LIST.map((z) => (
            <button
              key={z.sign}
              onClick={() => setSign(z.sign)}
              className="bg-lavender rounded-3xl py-3 font-bold shadow-soft hover:scale-105 transition-transform"
            >
              <div className="text-3xl">{z.emoji}</div>
              <div className="text-xs">{z.nameJa}</div>
            </button>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-3xl mx-auto px-4 py-8">
      <ResultCard ref={resultRef} title="星座占い結果" accent="bg-lavender">
        <div className="text-center mb-3">
          <div className="text-5xl">{signInfo.emoji}</div>
          <p className="font-bold">{signInfo.nameJa}</p>
          <p className="text-xs text-dark-brown/60">
            {today.getFullYear()}/{today.getMonth() + 1}/{today.getDate()}
          </p>
        </div>
        <div className="space-y-1 text-sm">
          <p>総合運: <Stars n={result.total} /></p>
          <p>恋愛運: <Stars n={result.love} /></p>
          <p>仕事運: <Stars n={result.work} /></p>
          <p>金運: <Stars n={result.money} /></p>
          <p>ラッキーカラー: {result.luckyColor}</p>
          <p>ラッキーアイテム: {result.luckyItem}</p>
        </div>
        <p className="mt-3 text-sm leading-relaxed">{result.message}</p>
      </ResultCard>
      <ShareButton
        targetRef={resultRef}
        title="星座占い結果 / うらない"
        text={`今日の${signInfo.nameJa}の運勢は…⭐`}
        url={window.location.origin + '/uranai-app/'}
      />
      <button onClick={() => setSign(null)} className="mt-4 block mx-auto text-sm underline">
        別の星座を選ぶ
      </button>
    </section>
  );
}
