import { Link } from 'react-router-dom';

type CardDef = { to: string; emoji: string; title: string; desc: string; bg: string };

const cards: CardDef[] = [
  { to: '/tarot', emoji: '🃏', title: 'タロット占い', desc: '今日のテーマに合うカードを引きます', bg: 'bg-pink-pastel' },
  { to: '/horoscope', emoji: '⭐', title: '星座占い', desc: '12星座の今日の運勢をチェック', bg: 'bg-lavender' },
  { to: '/shichu', emoji: '🐉', title: '東洋占い', desc: '生年月日から日柱の性格を診断', bg: 'bg-mint' },
];

export default function FortuneTypeSelector() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-center text-coral mb-2 font-en">Pick your fortune ✨</h2>
      <p className="text-center text-dark-brown/70 mb-8">今日のあなたに合う占いを選んでね</p>
      <div className="grid gap-4 md:grid-cols-3">
        {cards.map((c) => (
          <Link
            key={c.to}
            to={c.to}
            className={`${c.bg} rounded-4xl p-6 shadow-soft transition-transform hover:scale-105 active:scale-95`}
          >
            <div className="text-5xl mb-2">{c.emoji}</div>
            <h3 className="text-xl font-bold">{c.title}</h3>
            <p className="text-sm text-dark-brown/70 mt-1">{c.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
