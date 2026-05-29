export type ZodiacSign =
  | 'aries' | 'taurus' | 'gemini' | 'cancer'
  | 'leo' | 'virgo' | 'libra' | 'scorpio'
  | 'sagittarius' | 'capricorn' | 'aquarius' | 'pisces';

export type ZodiacInfo = { sign: ZodiacSign; nameJa: string; emoji: string; from: [number, number]; to: [number, number] };

/** Month-day range for date-based auto detection. */
export const ZODIAC_LIST: ZodiacInfo[] = [
  { sign: 'capricorn', nameJa: 'やぎ座', emoji: '♑', from: [12, 22], to: [1, 19] },
  { sign: 'aquarius', nameJa: 'みずがめ座', emoji: '♒', from: [1, 20], to: [2, 18] },
  { sign: 'pisces', nameJa: 'うお座', emoji: '♓', from: [2, 19], to: [3, 20] },
  { sign: 'aries', nameJa: 'おひつじ座', emoji: '♈', from: [3, 21], to: [4, 19] },
  { sign: 'taurus', nameJa: 'おうし座', emoji: '♉', from: [4, 20], to: [5, 20] },
  { sign: 'gemini', nameJa: 'ふたご座', emoji: '♊', from: [5, 21], to: [6, 21] },
  { sign: 'cancer', nameJa: 'かに座', emoji: '♋', from: [6, 22], to: [7, 22] },
  { sign: 'leo', nameJa: 'しし座', emoji: '♌', from: [7, 23], to: [8, 22] },
  { sign: 'virgo', nameJa: 'おとめ座', emoji: '♍', from: [8, 23], to: [9, 22] },
  { sign: 'libra', nameJa: 'てんびん座', emoji: '♎', from: [9, 23], to: [10, 23] },
  { sign: 'scorpio', nameJa: 'さそり座', emoji: '♏', from: [10, 24], to: [11, 22] },
  { sign: 'sagittarius', nameJa: 'いて座', emoji: '♐', from: [11, 23], to: [12, 21] },
];

export type HoroscopePattern = {
  total: 1 | 2 | 3 | 4 | 5;
  love: 1 | 2 | 3 | 4 | 5;
  work: 1 | 2 | 3 | 4 | 5;
  money: 1 | 2 | 3 | 4 | 5;
  luckyColor: string;
  luckyItem: string;
  message: string;
};

/** 12 patterns shared across signs. seed picks one. */
export const PATTERNS: HoroscopePattern[] = [
  { total: 5, love: 5, work: 4, money: 4, luckyColor: 'ピンク', luckyItem: 'リップクリーム', message: '世界があなたに微笑む日。気になる人に話しかけてみて。' },
  { total: 4, love: 4, work: 5, money: 3, luckyColor: 'ラベンダー', luckyItem: '紙の手帳', message: '集中力が冴え渡る。やりかけのタスクを片付けるチャンス。' },
  { total: 4, love: 3, work: 3, money: 5, luckyColor: 'ゴールド', luckyItem: '小さな貯金箱', message: '思わぬところに小さな幸運。レシートを見直してみよう。' },
  { total: 3, love: 4, work: 3, money: 3, luckyColor: 'ミント', luckyItem: 'ハーブティー', message: 'ゆるやかに調和する日。深呼吸を忘れずに。' },
  { total: 5, love: 3, work: 5, money: 5, luckyColor: 'スカイブルー', luckyItem: 'お気に入りのペン', message: '計画通りが心地いい。決めたことを淡々とやろう。' },
  { total: 3, love: 5, work: 2, money: 3, luckyColor: 'コーラル', luckyItem: 'ハート型のお菓子', message: '人との縁が深まる予感。優しい言葉が鍵。' },
  { total: 2, love: 2, work: 4, money: 4, luckyColor: 'ホワイト', luckyItem: 'ハンカチ', message: '一歩引いて見渡すと違う景色。焦らないで。' },
  { total: 4, love: 4, work: 4, money: 4, luckyColor: 'クリーム', luckyItem: '推しのキーホルダー', message: '小さな"好き"が運を運んでくる。' },
  { total: 5, love: 5, work: 5, money: 4, luckyColor: 'パステルパープル', luckyItem: '香りのよいハンドクリーム', message: '輝きが止まらない日。チャンスを逃さないで。' },
  { total: 2, love: 3, work: 3, money: 2, luckyColor: 'グレージュ', luckyItem: 'ぬいぐるみ', message: 'ゆっくりペースで OK。自分を労ろう。' },
  { total: 4, love: 5, work: 3, money: 3, luckyColor: 'ローズ', luckyItem: '花のステッカー', message: '誰かの優しさに気づける日。「ありがとう」を声に出して。' },
  { total: 3, love: 3, work: 4, money: 4, luckyColor: 'アクアブルー', luckyItem: '水筒', message: 'マイペースが武器になる。比べないで進もう。' },
];
