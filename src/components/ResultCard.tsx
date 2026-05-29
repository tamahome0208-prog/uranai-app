import { forwardRef, ReactNode } from 'react';

type Props = {
  title: string;
  children: ReactNode;
  /** Tailwind background class for header band */
  accent?: string;
};

const ResultCard = forwardRef<HTMLDivElement, Props>(function ResultCard(
  { title, children, accent = 'bg-pink-pastel' },
  ref,
) {
  return (
    <div
      ref={ref}
      className="relative bg-white rounded-4xl shadow-soft overflow-hidden mx-auto max-w-md w-full"
      style={{ aspectRatio: '4 / 5' }}
    >
      <div className={`${accent} px-6 py-4`}>
        <h2 className="text-2xl font-bold font-en text-dark-brown">{title}</h2>
      </div>
      <div className="px-6 py-5 h-full overflow-hidden">{children}</div>
      <div className="absolute bottom-2 right-3 text-[10px] text-dark-brown/40">
        うらない · github.io
      </div>
    </div>
  );
});

export default ResultCard;
