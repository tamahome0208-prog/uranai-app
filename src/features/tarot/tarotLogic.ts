import { mulberry32, pickN } from '../../lib/rng';
import { MAJOR_ARCANA, TarotCard } from './tarot.data';

export type TarotPosition = '結果' | '過去' | '現在' | '未来';

export type DrawnCard = {
  card: TarotCard;
  reversed: boolean;
  position: TarotPosition;
};

export function draw(seed: number, count: 1 | 3): DrawnCard[] {
  const rand = mulberry32(seed);
  const cards = pickN(MAJOR_ARCANA, count, rand);
  const positions: TarotPosition[] = count === 1 ? ['結果'] : ['過去', '現在', '未来'];
  return cards.map((card, i) => ({
    card,
    reversed: rand() < 0.5,
    position: positions[i],
  }));
}
