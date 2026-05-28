# 占いアプリ 設計仕様書

- **作成日**: 2026-05-29
- **対象**: 占いアプリ MVP v1.0.0
- **公開先**: GitHub Pages(public repo)
- **運用コスト**: ¥0(完全クライアントサイド・外部APIなし)

---

## 1. 目的とスコープ

ポップ・かわいい(Z世代向け)テーマの占いアプリを GitHub Pages 上で公開し、SNS でシェアされることをゴールとする。3種類の占い(タロット / 星座 / 簡易四柱推命)を1つのアプリにまとめ、結果画像生成と SNS シェアを核心機能とする。

### 含むもの(MVP)
- ホーム画面(3占い選択)
- タロット占い(大アルカナ22枚、テーマ4種 × スプレッド1枚/3枚)
- 星座占い(12星座、当日 seed 結果)
- 簡易四柱推命(生年月日 → 日柱十干十二支 → 性格 + 今日の運勢)
- 結果画像生成(html-to-image)+ Web Share API + X intent フォールバック
- 固定 OGP 画像
- ポップ・かわいいテーマ
- レスポンシブ(モバイルファースト)

### 含まないもの(YAGNI)
結果パーマリンク、履歴保存、ユーザーアカウント、Analytics、動的 OGP、多言語、ダークモード切替、小アルカナ56枚、フル四柱推命(年・月・時柱、十神、大運)、PWA インストール。

---

## 2. アーキテクチャ

完全クライアントサイド SPA。ビルド成果物を GitHub Pages へ配信。状態は React state(揮発)と URL ルートのみ。サーバー・DB・外部 API・認証なし。

```
ブラウザ
 ├─ React SPA (Vite build)
 │   ├─ ルート: /  /tarot  /horoscope  /shichu
 │   ├─ 共通UI: Header / ShareButton / ResultCard (テーマは Tailwind config で集中管理)
 │   └─ 占いごとのモジュール (純関数 + データJSON)
 └─ 結果画像: html-to-image で DOM → PNG
        └─ Web Share API / aタグ download / X intent

GitHub
 ├─ main ブランチ (ソース)
 └─ Actions: build → gh-pages ブランチへ自動デプロイ
```

### モジュール境界の原則

各占い(tarot / horoscope / shichu)は独立した `features/<name>/` に閉じ、外部とは「ページコンポーネント」「データ JSON」「純関数ロジック」の3つだけを持つ。1占いを差し替えても他に影響しない構造。

---

## 3. 技術スタック

| 用途 | ライブラリ | 備考 |
|---|---|---|
| ビルド | Vite | `base: '/uranai-app/'` |
| UI | React 18 + TypeScript | |
| ルーティング | react-router-dom | `404.html` を `index.html` コピーにする SPA フォールバック |
| スタイル | Tailwind CSS | カスタム配色 + 角丸 + ふんわりシャドウ |
| アニメ | Framer Motion | カードめくり、ふわふわ |
| 画像生成 | html-to-image | 結果 DOM → PNG |
| テスト | Vitest + @testing-library/react | |
| デプロイ | peaceiris/actions-gh-pages | GitHub Actions |

すべて OSS・商用利用可・無料。

---

## 4. フォルダ構成

```
uranai-app/
├─ .github/workflows/deploy.yml
├─ public/
│   ├─ og.png                        # OGP固定画像 1200x630
│   ├─ favicon.svg
│   └─ cards/                        # タロットカード画像(PD or CC0)
├─ src/
│   ├─ main.tsx
│   ├─ App.tsx
│   ├─ components/
│   │   ├─ Header.tsx
│   │   ├─ ShareButton.tsx
│   │   ├─ ResultCard.tsx
│   │   └─ FortuneTypeSelector.tsx
│   ├─ features/
│   │   ├─ tarot/
│   │   │   ├─ TarotPage.tsx
│   │   │   ├─ tarotLogic.ts
│   │   │   └─ tarot.data.ts
│   │   ├─ horoscope/
│   │   │   ├─ HoroscopePage.tsx
│   │   │   ├─ horoscopeLogic.ts
│   │   │   └─ horoscope.data.ts
│   │   └─ shichu/
│   │       ├─ ShichuPage.tsx
│   │       ├─ shichuLogic.ts
│   │       └─ shichu.data.ts
│   ├─ lib/
│   │   ├─ rng.ts                    # mulberry32 シード付き乱数
│   │   └─ shareImage.ts             # html-to-image ラッパ
│   └─ styles/
│       └─ index.css                 # Tailwind directives
├─ index.html
├─ 404.html                          # index.html のコピー(SPA fallback)
├─ vite.config.ts
├─ tailwind.config.ts
├─ tsconfig.json
└─ package.json
```

`lib/analytics.ts` は **MVP では入れない**(個人情報・外部送信を回避)。

---

## 5. 占い3種の仕様

### 5.1 タロット占い

**入力**: テーマ4種(総合運/恋愛運/仕事運/金運) + スプレッド2種(1枚引き / 3枚引き=過去・現在・未来)

**データ構造** (`tarot.data.ts`):
```ts
type TarotCard = {
  id: number;           // 0..21
  name: string;         // "The Fool"
  nameJa: string;       // "愚者"
  image: string;        // /uranai-app/cards/00-fool.png
  keywords: string[];
  upright: { 総合: string; 恋愛: string; 仕事: string; 金運: string };
  reversed: { 総合: string; 恋愛: string; 仕事: string; 金運: string };
};
```
大アルカナ22枚を定義。

**ロジック** (`tarotLogic.ts`):
```ts
type DrawnCard = { card: TarotCard; reversed: boolean; position: '過去' | '現在' | '未来' | '結果' };
draw(seed: number, count: 1 | 3): DrawnCard[]
// 非復元抽出 N 枚(同じカードは複数枚出ない)。
// 各カードについて独立に rng() < 0.5 で正位置/逆位置を判定。
// count=1 のとき position='結果'、count=3 のとき '過去'→'現在'→'未来'。
```

**画面遷移**: テーマ選択 → スプレッド選択 → カード裏面が並ぶ → タップでめくる(Framer Motion flip)→ 結果

**画像著作権**: 使用するタロットカード画像は **以下のいずれかに限定**:
- ライダー・ウェイト・スミス版(1909年初版、パブリックドメイン)
- 自作 SVG
- CC0 / CC-BY のフリー素材(クレジット表示必要なら footer に記載)

### 5.2 星座占い

**入力**: 12星座を星座アイコンから選択。誕生日入力欄も用意し、入力時は自動判定。

**データ構造** (`horoscope.data.ts`):
```ts
type HoroscopePattern = {
  total: 1 | 2 | 3 | 4 | 5;          // 総合★
  love: 1 | 2 | 3 | 4 | 5;
  work: 1 | 2 | 3 | 4 | 5;
  money: 1 | 2 | 3 | 4 | 5;
  luckyColor: string;                 // "ピンク"
  luckyItem: string;                  // "ハート型のお菓子"
  message: string;                    // 一言メッセージ
};
// 12星座 × 12パターン = 144 件
```

**ロジック** (`horoscopeLogic.ts`):
```ts
forSign(sign: ZodiacSign, date: Date): HoroscopePattern
// seed を mulberry32 に渡し、得た値で 12 パターンから1つ選ぶ。
// seed の式: dayKey = 年 * 10000 + 月 * 100 + 日;
//            signSalt = (signIndex + 1) * 2654435761; // Knuth multiplicative hash
//            seed = (dayKey + signSalt) >>> 0;        // 32bit unsigned
// 同じ日 + 同じ星座 → 必ず同じパターン(おみくじ感)。
// 異なる星座どうしが同じパターンに偏らないよう signSalt で分散。
```

**画面遷移**: 星座選択 → 結果カード(星座シンボル + 各運勢ゲージ + コメント)

### 5.3 簡易四柱推命

**入力**: 生年月日(必須)、生まれた時間(任意、未入力なら 12:00 扱い)

**スコープ縮小理由**: 正統な四柱推命(年・月・日・時の4柱、十神、大運)は立春切り替えや旧暦変換が複雑で、MVP には重い。**日柱の十干十二支(命式の中心)1柱だけ**に絞り、性格と今日の運勢を出す。学術的厳密さではなくエンタメ重視。

**ロジック** (`shichuLogic.ts`):
```ts
calcDayPillar(birthdate: Date): { kan: TenKan; shi: JuniShi }
// 1900-01-31(甲子)を基準にした日数差から60干支サイクルで算出
// → 簡易式: pillarIndex = (daysSince1900_01_31) % 60
```

**データ構造** (`shichu.data.ts`):
```ts
type DayPillarMeaning = {
  characterTendency: string;          // 性格傾向(200字程度)
  todayFortune: string;               // 今日の運勢(100字程度)
};
// 60干支 × 2項目
```

**画面遷移**: 生年月日入力 → 結果カード(あなたの日干「○」+ 性格 + 今日の運勢)

**バリデーション**: 1900年1月31日未満 → エラー。未来日付 → エラー。

---

## 6. 共通コンポーネント

### Header
ロゴ + アプリ名 + ナビ(タロット / 星座 / 東洋)。モバイルはハンバーガー。

### ResultCard
全占い共通の結果表示枠。**サイズ 1080×1350(Instagram 4:5)** を基準にし、そのまま画像化したときに映える形にする。フッタに `https://<user>.github.io/uranai-app/` を小さく表示。

### ShareButton
```ts
<ShareButton targetRef={resultRef} title="..." text="..." />
```
- `html-to-image` で `targetRef` を PNG 化
- 共有経路の判定順序(上から優先):
  1. `navigator.canShare && navigator.canShare({ files: [pngFile] })` が true → `navigator.share({ files, title, text })`
  2. 上記が false で `navigator.share` が存在(主に PC Chrome) → `navigator.share({ title, text, url })`(画像なしテキスト共有)
  3. 完全非対応(古いブラウザ) → 画像を自動ダウンロード + X intent URL(`https://twitter.com/intent/tweet?text=...&url=...`)を新規タブで開く
- 画像生成失敗時(例: `html-to-image` が古いブラウザで動かない) → alert で「お使いの端末では画像保存に対応していません。URL を共有してください」+ X intent URL を新規タブで開く

### FortuneTypeSelector
ホーム画面用。3占いの大きなカードボタン(タロット🃏 / 星座占い⭐ / 東洋占い🐉)。ホバーで光る、タップでルート遷移。

---

## 7. デザインシステム

### カラーパレット(Tailwind config)
- ベース: クリーム白 `#FFF8F1`
- メイン: ピンクパステル `#FFD7E1`
- アクセント1: ラベンダー `#C8B6FF`
- アクセント2: ミントグリーン `#B8F2D8`
- 強調: コーラル `#FF8FA3`
- テキスト: ダークブラウン `#3D2C2E`

### タイポグラフィ
- 日本語: `Zen Maru Gothic`(Google Fonts、丸ゴ)
- 英字: `Fredoka`(Google Fonts、ポップ丸文字)
- 見出し: 太字、影付き

### 形状
- 角丸大きめ(`rounded-3xl` = 24px)
- ふんわりシャドウ(`shadow-lg shadow-pink-200/50`)
- アクセントに星・ハート・キラキラの SVG

---

## 8. ルーティング

```
/                  → FortuneTypeSelector
/tarot             → TarotPage
/horoscope         → HoroscopePage
/shichu            → ShichuPage
/*                 → Navigate to /
```

GitHub Pages の SPA 対応: `public/404.html` を `index.html` のコピーとして配置。GitHub Pages は不明な URL に対し `404.html` を返すので、それが SPA エントリとして機能する(`gh-pages` SPA fallback パターン)。

---

## 9. エラー処理

| 場面 | 対処 |
|---|---|
| 生年月日が不正(未入力・未来日付・1900年未満) | 入力欄下に赤文字、「占う」ボタン disabled |
| 画像生成失敗(古ブラウザ) | alert で「お使いの端末では画像保存に対応していません」 |
| 不明ルート | `<Navigate to="/">` でホームへ |
| 致命的 JS エラー | `ErrorBoundary` で「占いの星が乱れています…再読み込みしてください」画面 |

---

## 10. テスト戦略

### ユニットテスト(Vitest)
- `tarotLogic.draw(seed, count)`: 同一 seed → 同一結果(再現性)、重複なし、count 通り返る
- `horoscopeLogic.forSign(sign, date)`: 同一 date+sign → 同一結果、異なる日 → 結果分布あり
- `shichuLogic.calcDayPillar(date)`: 既知の正解日付 → 既知の干支(事前計算した正解表で検証)、境界(1900-01-31 = 甲子)、未来日付エラー、1900年未満エラー
- `lib/rng.ts mulberry32`: 既知 seed の出力列が固定

### コンポーネントテスト(@testing-library/react)
- 各 Page の主要操作(選択 → 結果表示)が動くこと
- ShareButton の画像生成は html-to-image をモックして呼び出し引数を検証

### 受け入れ基準
1. ホームで3占いそれぞれに遷移できる
2. 各占いで結果が表示され、画像保存と SNS シェアができる
3. 同じ日の星座占いは同じ結果(seed=日付)
4. `npm run test` が全て通る
5. `npm run build` がエラーなく成功
6. `git push` で GitHub Pages に自動デプロイされ、公開 URL でアクセス可能
7. iPhone Safari / Android Chrome / PC Chrome で表示崩れなし
8. PC Chrome のシークレットウィンドウで `npm run build` 後のローカル `dist/` を配信し、Chrome DevTools の Lighthouse(モバイル設定)で Performance ≥ 80、Accessibility ≥ 90

---

## 11. CI/CD

`.github/workflows/deploy.yml`:
```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    permissions:
      contents: write
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run test -- --run
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

初回セットアップ:
1. GitHub に public repo を新規作成(例: `uranai-app`)
2. Repo Settings → Actions → General → Workflow permissions: **Read and write** を有効化(workflow 内の `permissions: contents: write` だけでは push 元によって権限不足になるため、両方設定するのが確実)
3. `main` に push(`GITHUB_TOKEN` は自動で渡される)
4. 初回 Actions 完了後、Repo Settings → Pages → Source: `Deploy from a branch` → `gh-pages` branch / `/ (root)` を選択
5. 公開 URL `https://<user>.github.io/<repo-name>/` を確認

---

## 12. 法令・安全性チェック

### コスト
- GitHub Pages public: 無料・無期限
- GitHub Actions: 無料枠 2,000分/月内で十分
- 全 npm 依存: OSS、商用利用可
- 外部 API: なし
- → **月額・従量とも¥0**

### 個人情報保護法
- 生年月日入力はブラウザ内のみで処理、外部送信なし
- Analytics 無し、トラッキング無し
- → **個人情報の「取得」に該当しない設計**

### 著作権法
- タロットカード画像は **パブリックドメイン版(RWS 1909)または CC0 素材または自作 SVG に限定**
- 占いテキストは自作
- フォントは Google Fonts(OFL、商用可)

### 景品表示法・薬機法
データテキスト作成時に以下を厳守:
- ❌ 「絶対」「100%」「必ず当たる」「保証」
- ❌ 「病気が治る」「痩せる」「恋人ができる」など医療・効果効能を断定する表現
- ✅ 「今日のラッキーアイテムは○○」「あなたの性格傾向」(エンタメ表現)
- ✅ フッタに **「本アプリの占い結果はエンターテインメントです」** を必ず表示

### 特電法・不正アクセス禁止法
- メール送信なし、認証なし → 該当なし

---

## 13. 完成後の運用

- README.md に「セットアップ」「ローカル開発」「デプロイ」を記載
- LICENSE: MIT
- バージョン管理: `main` ブランチ単一、`gh-pages` は自動生成
- バグ修正・コンテンツ追加は通常 PR フローで
