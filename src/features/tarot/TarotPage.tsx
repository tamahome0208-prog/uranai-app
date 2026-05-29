import { useRef, useState } from 'react';
import ResultCard from '../../components/ResultCard';
import ShareButton from '../../components/ShareButton';
import { draw, DrawnCard } from './tarotLogic';
import { TarotTheme } from './tarot.data';

type Step = 'theme' | 'spread' | 'result';

const THEMES: TarotTheme[] = ['総合', '恋愛', '仕事', '金運'];

export default function TarotPage() {
  const [step, setStep] = useState<Step>('theme');
  const [theme, setTheme] = useState<TarotTheme | null>(null);
  const [result, setResult] = useState<DrawnCard[] | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  function pickTheme(t: TarotTheme) {
    setTheme(t);
    setStep('spread');
  }

  function pickSpread(count: 1 | 3) {
    const seed = Date.now();
    setResult(draw(seed, count));
    setStep('result');
  }

  function restart() {
    setStep('theme');
    setTheme(null);
    setResult(null);
  }

  return (
    <section className="max-w-3xl mx-auto px-4 py-8">
      {step === 'theme' && (
        <>
          <h2 className="text-2xl font-bold text-center mb-6">テーマを選んでね 🃏</h2>
          <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
            {THEMES.map((t) => (
              <button
                key={t}
                onClick={() => pickTheme(t)}
                className="bg-pink-pastel rounded-3xl py-4 font-bold shadow-soft hover:scale-105 transition-transform"
              >
                {t}運
              </button>
            ))}
          </div>
        </>
      )}

      {step === 'spread' && theme && (
        <>
          <h2 className="text-2xl font-bold text-center mb-6">スプレッドを選んでね</h2>
          <div className="flex flex-col gap-3 max-w-sm mx-auto">
            <button
              onClick={() => pickSpread(1)}
              className="bg-lavender rounded-3xl py-4 font-bold shadow-soft hover:scale-105 transition-transform"
            >
              🃏 1枚引き(今日の結果)
            </button>
            <button
              onClick={() => pickSpread(3)}
              className="bg-mint rounded-3xl py-4 font-bold shadow-soft hover:scale-105 transition-transform"
            >
              🃏🃏🃏 3枚引き(過去・現在・未来)
            </button>
          </div>
          <button onClick={restart} className="mt-6 block mx-auto text-sm underline">← テーマを選び直す</button>
        </>
      )}

      {step === 'result' && result && theme && (
        <>
          <ResultCard ref={resultRef} title="タロット結果" accent="bg-pink-pastel">
            <p className="text-sm mb-3 text-dark-brown/70">テーマ: {theme}運</p>
            <div className="flex justify-center gap-3 mb-3">
              {result.map((d) => (
                <div key={d.card.id} className="text-center">
                  <img
                    src={d.card.image}
                    alt={d.card.nameJa}
                    className="w-20 mx-auto"
                    style={{ transform: d.reversed ? 'rotate(180deg)' : 'none' }}
                  />
                  <p className="text-xs mt-1">{d.position}</p>
                  <p className="text-xs font-bold">{d.card.nameJa}{d.reversed && '(逆)'}</p>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              {result.map((d) => (
                <p key={d.card.id} className="text-sm leading-relaxed">
                  <span className="font-bold">{d.position}: </span>
                  {(d.reversed ? d.card.reversed : d.card.upright)[theme]}
                </p>
              ))}
            </div>
          </ResultCard>
          <ShareButton
            targetRef={resultRef}
            title="タロット結果 / うらない"
            text={`今日のタロット占い(${theme}運)の結果です🃏`}
            url={window.location.origin + '/uranai-app/'}
          />
          <button onClick={restart} className="mt-4 block mx-auto text-sm underline">もう一度占う</button>
        </>
      )}
    </section>
  );
}
