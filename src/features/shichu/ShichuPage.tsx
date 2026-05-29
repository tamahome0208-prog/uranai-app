import { useRef, useState } from 'react';
import ResultCard from '../../components/ResultCard';
import ShareButton from '../../components/ShareButton';
import { calcDayPillar, validateBirthdate, DayPillar } from './shichuLogic';
import { SIXTY_PILLARS } from './shichu.data';

export default function ShichuPage() {
  const [dateStr, setDateStr] = useState('');
  const [pillar, setPillar] = useState<DayPillar | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const parsed = dateStr ? new Date(dateStr + 'T12:00:00') : null;
  const validation = parsed ? validateBirthdate(parsed) : 'invalid';
  const canSubmit = validation === 'ok';

  function onSubmit() {
    if (!canSubmit || !parsed) return;
    setPillar(calcDayPillar(parsed));
  }

  function restart() {
    setPillar(null);
    setDateStr('');
  }

  if (pillar) {
    const meaning = SIXTY_PILLARS[pillar.index];
    return (
      <section className="max-w-3xl mx-auto px-4 py-8">
        <ResultCard ref={resultRef} title="東洋占い結果" accent="bg-mint">
          <div className="text-center mb-3">
            <p className="text-xs text-dark-brown/70">あなたの日柱</p>
            <p className="text-5xl font-bold">{pillar.kan}{pillar.shi}</p>
          </div>
          <div className="space-y-2 text-sm">
            <div>
              <p className="font-bold">🌱 性格傾向</p>
              <p className="leading-relaxed">{meaning.characterTendency}</p>
            </div>
            <div>
              <p className="font-bold mt-2">🌸 今日の運勢</p>
              <p className="leading-relaxed">{meaning.todayFortune}</p>
            </div>
          </div>
        </ResultCard>
        <ShareButton
          targetRef={resultRef}
          title="東洋占い結果 / うらない"
          text={`私の日柱は${pillar.kan}${pillar.shi}でした🐉`}
          url={window.location.origin + '/uranai-app/'}
        />
        <button onClick={restart} className="mt-4 block mx-auto text-sm underline">
          別の日付で占う
        </button>
      </section>
    );
  }

  return (
    <section className="max-w-3xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-center mb-6">生年月日を入れてね 🐉</h2>
      <div className="max-w-sm mx-auto">
        <label className="block mb-2 text-sm" htmlFor="birthdate">生年月日</label>
        <input
          id="birthdate"
          type="date"
          value={dateStr}
          min="1900-01-31"
          max={new Date().toISOString().slice(0, 10)}
          onChange={(e) => setDateStr(e.target.value)}
          className="w-full px-4 py-3 rounded-3xl border-2 border-mint focus:border-coral focus:outline-none"
        />
        {validation === 'future' && (
          <p className="text-coral text-xs mt-2">未来の日付は選べません。</p>
        )}
        {validation === 'too_old' && (
          <p className="text-coral text-xs mt-2">1900年1月31日以降の日付を入れてください。</p>
        )}
        <button
          onClick={onSubmit}
          disabled={!canSubmit}
          className="mt-6 w-full py-4 rounded-full bg-coral text-white font-bold shadow-soft disabled:opacity-50 hover:scale-105 transition-transform"
        >
          🐉 占う
        </button>
      </div>
    </section>
  );
}
