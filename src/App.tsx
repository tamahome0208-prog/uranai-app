import { Route, Routes, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import FortuneTypeSelector from './components/FortuneTypeSelector';
import ErrorBoundary from './components/ErrorBoundary';
import TarotPage from './features/tarot/TarotPage';
import HoroscopePage from './features/horoscope/HoroscopePage';

// 仮プレースホルダ(Stage 5 で本物に置換)
const ShichuPlaceholder = () => <div className="p-8">東洋(実装予定)</div>;

export default function App() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<FortuneTypeSelector />} />
            <Route path="/tarot" element={<TarotPage />} />
            <Route path="/horoscope" element={<HoroscopePage />} />
            <Route path="/shichu" element={<ShichuPlaceholder />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </ErrorBoundary>
  );
}
