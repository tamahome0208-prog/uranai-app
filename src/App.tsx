import { Route, Routes, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import FortuneTypeSelector from './components/FortuneTypeSelector';
import ErrorBoundary from './components/ErrorBoundary';

// 仮プレースホルダ(Stage 3,4,5 で本物に置換)
const TarotPlaceholder = () => <div className="p-8">タロット(実装予定)</div>;
const HoroscopePlaceholder = () => <div className="p-8">星座(実装予定)</div>;
const ShichuPlaceholder = () => <div className="p-8">東洋(実装予定)</div>;

export default function App() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<FortuneTypeSelector />} />
            <Route path="/tarot" element={<TarotPlaceholder />} />
            <Route path="/horoscope" element={<HoroscopePlaceholder />} />
            <Route path="/shichu" element={<ShichuPlaceholder />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </ErrorBoundary>
  );
}
