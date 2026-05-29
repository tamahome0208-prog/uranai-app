import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="sticky top-0 z-10 backdrop-blur bg-cream/70 border-b border-pink-pastel/40">
      <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-2xl font-en font-bold text-coral">
          うらない
        </Link>
        <nav className="flex gap-3 text-sm">
          <Link to="/tarot" className="px-3 py-1 rounded-full hover:bg-pink-pastel/60">🃏 タロット</Link>
          <Link to="/horoscope" className="px-3 py-1 rounded-full hover:bg-lavender/60">⭐ 星座</Link>
          <Link to="/shichu" className="px-3 py-1 rounded-full hover:bg-mint/60">🐉 東洋</Link>
        </nav>
      </div>
    </header>
  );
}
