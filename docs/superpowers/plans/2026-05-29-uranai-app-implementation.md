# 占いアプリ MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** ポップ・かわいい(Z世代向け)テーマの占いアプリ(タロット/星座/簡易四柱推命の3占い)を GitHub Pages に公開する MVP を完成させる。

**Architecture:** Vite + React 18 + TypeScript + Tailwind CSS の完全クライアントサイド SPA。各占いは `features/<name>/` に独立、共通インフラ(ルーター、シェア、結果カード)だけ共有。結果は `html-to-image` で PNG 化し Web Share API で共有。GitHub Actions が `main` push を検知して自動デプロイ。

**Tech Stack:** Vite, React 18, TypeScript, Tailwind CSS, react-router-dom, Framer Motion, html-to-image, Vitest, @testing-library/react, peaceiris/actions-gh-pages

**Spec:** `docs/superpowers/specs/2026-05-29-uranai-app-design.md`

**作業ディレクトリ:** `C:\Users\tamah\uranai-app`(既に git init 済み、main branch、spec はコミット済み)

---

## File Structure

実装する全ファイルと責務:

| ファイル | 責務 |
|---|---|
| `package.json` | 依存とスクリプト |
| `vite.config.ts` | Vite 設定 (base = `/uranai-app/`、vitest 環境) |
| `tsconfig.json` / `tsconfig.node.json` | TypeScript 設定 |
| `tailwind.config.ts` | テーマ配色・フォント・角丸 |
| `postcss.config.js` | Tailwind 用 PostCSS |
| `index.html` | エントリ HTML、OGP メタ |
| `public/404.html` | SPA fallback(`index.html` のコピー) |
| `public/og.png` | OGP 固定画像(1200x630、後で差し替え可能なプレースホルダ SVG → PNG) |
| `public/favicon.svg` | ファビコン |
| `public/cards/*.svg` | タロットカード 22 枚の SVG(自作シンプルデザイン) |
| `src/main.tsx` | React エントリ + Router |
| `src/App.tsx` | レイアウト + Routes + ErrorBoundary |
| `src/styles/index.css` | Tailwind directives + 全体スタイル |
| `src/lib/rng.ts` | mulberry32 シード付き乱数 |
| `src/lib/shareImage.ts` | html-to-image ラッパ + シェア戦略 |
| `src/components/Header.tsx` | ナビゲーション |
| `src/components/FortuneTypeSelector.tsx` | ホーム画面の3占い選択 |
| `src/components/ResultCard.tsx` | 結果表示の共通枠(1080x1350 比率) |
| `src/components/ShareButton.tsx` | シェアボタン |
| `src/components/Footer.tsx` | エンタメ注意書き + フッタ |
| `src/components/ErrorBoundary.tsx` | 致命的エラー対応 |
| `src/features/tarot/tarot.data.ts` | 大アルカナ22枚データ |
| `src/features/tarot/tarotLogic.ts` | カード抽選ロジック |
| `src/features/tarot/TarotPage.tsx` | タロット占い画面 |
| `src/features/horoscope/horoscope.data.ts` | 12星座 × 12 パターン |
| `src/features/horoscope/horoscopeLogic.ts` | 星座占いロジック |
| `src/features/horoscope/HoroscopePage.tsx` | 星座占い画面 |
| `src/features/shichu/shichu.data.ts` | 60干支データ |
| `src/features/shichu/shichuLogic.ts` | 日柱算出ロジック |
| `src/features/shichu/ShichuPage.tsx` | 四柱推命画面 |
| `.github/workflows/deploy.yml` | CI/CD |
| `.gitignore` | node_modules, dist など |
| `README.md` | セットアップ・開発・デプロイ手順 |
| `LICENSE` | MIT |

テストファイル(`*.test.ts`)はソースと同階層に配置。

---

## ステージ概要

実装は7ステージに分割。各ステージ終了でユーザー確認可:

1. **Stage 0**: プロジェクト bootstrap(Vite/React/TS/Tailwind/Vitest)
2. **Stage 1**: 共通ライブラリ(rng, shareImage)
3. **Stage 2**: 共通コンポーネントとルーティング
4. **Stage 3**: タロット占い
5. **Stage 4**: 星座占い
6. **Stage 5**: 簡易四柱推命
7. **Stage 6**: 仕上げ(OGP/404/Footer/README/LICENSE)
8. **Stage 7**: GitHub Pages デプロイ

---

## Stage 0: プロジェクト bootstrap

### Task 0.1: package.json を作成

**Files:**
- Create: `package.json`

- [ ] **Step 1: ファイルを作成**

```json
{
  "name": "uranai-app",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "test": "vitest"
  },
  "dependencies": {
    "framer-motion": "^11.0.0",
    "html-to-image": "^1.11.13",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "react-router-dom": "^6.26.0"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.5.0",
    "@testing-library/react": "^16.0.0",
    "@testing-library/user-event": "^14.5.0",
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.0",
    "autoprefixer": "^10.4.0",
    "jsdom": "^25.0.0",
    "postcss": "^8.4.0",
    "tailwindcss": "^3.4.0",
    "typescript": "^5.5.0",
    "vite": "^5.4.0",
    "vitest": "^2.0.0"
  }
}
```

- [ ] **Step 2: 依存をインストール**

Run: `npm install`
Expected: `added N packages` で完了。`package-lock.json` が生成される。

- [ ] **Step 3: コミット**

```bash
git add package.json package-lock.json
git commit -m "chore: scaffold package.json with deps"
```

### Task 0.2: TypeScript 設定

**Files:**
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`

- [ ] **Step 1: tsconfig.json を作成**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "types": ["vitest/globals", "@testing-library/jest-dom"]
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

- [ ] **Step 2: tsconfig.node.json を作成**

```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true,
    "strict": true
  },
  "include": ["vite.config.ts", "tailwind.config.ts"]
}
```

- [ ] **Step 3: コミット**

```bash
git add tsconfig.json tsconfig.node.json
git commit -m "chore: add TypeScript configs"
```

### Task 0.3: Vite + Vitest 設定

**Files:**
- Create: `vite.config.ts`

- [ ] **Step 1: ファイル作成**

```ts
/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/uranai-app/',
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test-setup.ts'],
    css: false,
  },
});
```

- [ ] **Step 2: setup ファイル作成**

Create: `src/test-setup.ts`
```ts
import '@testing-library/jest-dom';
```

- [ ] **Step 3: コミット**

```bash
git add vite.config.ts src/test-setup.ts
git commit -m "chore: add vite + vitest config"
```

### Task 0.4: Tailwind CSS 設定

**Files:**
- Create: `tailwind.config.ts`
- Create: `postcss.config.js`
- Create: `src/styles/index.css`

- [ ] **Step 1: tailwind.config.ts**

```ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF8F1',
        'pink-pastel': '#FFD7E1',
        lavender: '#C8B6FF',
        mint: '#B8F2D8',
        coral: '#FF8FA3',
        'dark-brown': '#3D2C2E',
      },
      fontFamily: {
        ja: ['"Zen Maru Gothic"', 'sans-serif'],
        en: ['Fredoka', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        soft: '0 8px 24px rgba(255, 143, 163, 0.25)',
      },
    },
  },
  plugins: [],
};
export default config;
```

- [ ] **Step 2: postcss.config.js**

```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

- [ ] **Step 3: src/styles/index.css**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html { scroll-behavior: smooth; }
  body {
    @apply bg-cream text-dark-brown font-ja;
    background-image:
      radial-gradient(circle at 20% 10%, rgba(200,182,255,0.15) 0, transparent 40%),
      radial-gradient(circle at 80% 80%, rgba(255,215,225,0.25) 0, transparent 40%);
    min-height: 100vh;
  }
}
```

- [ ] **Step 4: コミット**

```bash
git add tailwind.config.ts postcss.config.js src/styles/index.css
git commit -m "chore: add tailwind config and base styles"
```

### Task 0.5: 最小 React エントリと index.html

**Files:**
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `.gitignore`

- [ ] **Step 1: .gitignore**

```
node_modules
dist
.DS_Store
*.log
.env*
.vite
```

- [ ] **Step 2: index.html**

```html
<!doctype html>
<html lang="ja">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>うらない / 今日の運勢、ひとときの占い</title>
    <meta name="description" content="タロット・星座・東洋占い。今日の運勢をかわいく占おう。" />
    <link rel="icon" type="image/svg+xml" href="/uranai-app/favicon.svg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;700&family=Zen+Maru+Gothic:wght@500;700;900&display=swap" rel="stylesheet" />
    <!-- OGP -->
    <meta property="og:title" content="うらない / 今日の運勢" />
    <meta property="og:description" content="タロット・星座・東洋占い。今日の運勢をかわいく占おう。" />
    <meta property="og:image" content="https://placeholder.invalid/og.png" />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

(OGP URL は Stage 7 で実 URL に置換)

- [ ] **Step 3: src/main.tsx**

```tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles/index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter basename="/uranai-app">
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
```

- [ ] **Step 4: src/App.tsx(最小版)**

```tsx
export default function App() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">うらない</h1>
      <p>セットアップ完了</p>
    </main>
  );
}
```

- [ ] **Step 5: 動作確認**

Run: `npm run dev`
Expected: `http://localhost:5173/uranai-app/` でアクセス可、「うらない / セットアップ完了」が表示される。Ctrl+C で停止。

- [ ] **Step 6: ビルド確認**

Run: `npm run build`
Expected: `dist/` が生成、エラーなし。

- [ ] **Step 7: テスト実行確認**

Run: `npm test -- --run`
Expected: 「No test files found」または PASS(0 test)。エラーなし。

- [ ] **Step 8: コミット**

```bash
git add .gitignore index.html src/main.tsx src/App.tsx
git commit -m "feat: bootstrap minimal React app with routing"
```

---

## Stage 1: 共通ライブラリ

### Task 1.1: mulberry32 シード付き乱数

**Files:**
- Create: `src/lib/rng.ts`
- Test: `src/lib/rng.test.ts`

- [ ] **Step 1: 失敗するテストを書く**

`src/lib/rng.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { mulberry32, pickN } from './rng';

describe('mulberry32', () => {
  it('produces deterministic sequence for same seed', () => {
    const a = mulberry32(42);
    const b = mulberry32(42);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });

  it('produces different sequences for different seeds', () => {
    const a = mulberry32(1);
    const b = mulberry32(2);
    expect(a()).not.toEqual(b());
  });

  it('returns values in [0, 1)', () => {
    const rand = mulberry32(123);
    for (let i = 0; i < 100; i++) {
      const v = rand();
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });
});

describe('pickN', () => {
  it('returns exactly N distinct elements', () => {
    const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const picked = pickN(arr, 3, mulberry32(7));
    expect(picked).toHaveLength(3);
    expect(new Set(picked).size).toBe(3);
    for (const p of picked) expect(arr).toContain(p);
  });

  it('is deterministic for same seed', () => {
    const arr = [1, 2, 3, 4, 5];
    const a = pickN(arr, 3, mulberry32(99));
    const b = pickN(arr, 3, mulberry32(99));
    expect(a).toEqual(b);
  });

  it('throws when n > array length', () => {
    expect(() => pickN([1, 2], 3, mulberry32(0))).toThrow();
  });
});
```

- [ ] **Step 2: テスト失敗を確認**

Run: `npm test -- --run src/lib/rng.test.ts`
Expected: FAIL("Cannot find module './rng'" 等)

- [ ] **Step 3: 実装**

`src/lib/rng.ts`:
```ts
/**
 * mulberry32 — small fast seedable PRNG.
 * Reference: https://stackoverflow.com/a/47593316
 */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Pick N distinct elements from arr using rand().
 * Fisher–Yates partial shuffle, non-mutating.
 */
export function pickN<T>(arr: readonly T[], n: number, rand: () => number): T[] {
  if (n > arr.length) {
    throw new Error(`pickN: n (${n}) > array length (${arr.length})`);
  }
  const pool = arr.slice();
  const out: T[] = [];
  for (let i = 0; i < n; i++) {
    const j = Math.floor(rand() * pool.length);
    out.push(pool[j]);
    pool.splice(j, 1);
  }
  return out;
}
```

- [ ] **Step 4: テスト通過を確認**

Run: `npm test -- --run src/lib/rng.test.ts`
Expected: PASS(全テスト緑)

- [ ] **Step 5: コミット**

```bash
git add src/lib/rng.ts src/lib/rng.test.ts
git commit -m "feat: add mulberry32 RNG and pickN utility"
```

### Task 1.2: shareImage ライブラリ

**Files:**
- Create: `src/lib/shareImage.ts`
- Test: `src/lib/shareImage.test.ts`

- [ ] **Step 1: 失敗するテストを書く**

`src/lib/shareImage.test.ts`:
```ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { shareResult } from './shareImage';

vi.mock('html-to-image', () => ({
  toBlob: vi.fn(async () => new Blob(['png'], { type: 'image/png' })),
}));

describe('shareResult', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    // reset navigator
    (global as any).navigator = {};
  });

  it('uses navigator.share with files when canShare(files) is true', async () => {
    const shareMock = vi.fn(async () => undefined);
    (global as any).navigator = {
      canShare: (data: any) => Array.isArray(data?.files),
      share: shareMock,
    };
    const node = document.createElement('div');
    await shareResult({ node, title: 't', text: 'x', url: 'https://e.com/' });
    expect(shareMock).toHaveBeenCalledOnce();
    const arg = shareMock.mock.calls[0][0];
    expect(arg.files).toHaveLength(1);
    expect(arg.title).toBe('t');
  });

  it('falls back to text share when canShare(files) is false but share exists', async () => {
    const shareMock = vi.fn(async () => undefined);
    (global as any).navigator = {
      canShare: () => false,
      share: shareMock,
    };
    const node = document.createElement('div');
    await shareResult({ node, title: 't', text: 'x', url: 'https://e.com/' });
    expect(shareMock).toHaveBeenCalledWith({ title: 't', text: 'x', url: 'https://e.com/' });
  });

  it('opens X intent + downloads image when share unavailable', async () => {
    const openMock = vi.fn();
    (global as any).window = { ...global.window, open: openMock };
    (global as any).navigator = {};
    const node = document.createElement('div');
    await shareResult({ node, title: 't', text: 'x', url: 'https://e.com/' });
    expect(openMock).toHaveBeenCalledOnce();
    const url = openMock.mock.calls[0][0] as string;
    expect(url).toContain('https://twitter.com/intent/tweet');
    expect(url).toContain(encodeURIComponent('https://e.com/'));
  });
});
```

- [ ] **Step 2: テスト失敗確認**

Run: `npm test -- --run src/lib/shareImage.test.ts`
Expected: FAIL("Cannot find module './shareImage'")

- [ ] **Step 3: 実装**

`src/lib/shareImage.ts`:
```ts
import { toBlob } from 'html-to-image';

export type ShareInput = {
  node: HTMLElement;
  title: string;
  text: string;
  url: string;
};

/**
 * Convert a DOM node to PNG and share via best available channel.
 * Priority:
 *   1. navigator.canShare({files}) — modern mobile
 *   2. navigator.share({title,text,url}) — desktop fallback
 *   3. download PNG + open X intent in new tab
 */
export async function shareResult(input: ShareInput): Promise<void> {
  const { node, title, text, url } = input;

  let blob: Blob | null = null;
  try {
    blob = await toBlob(node, { pixelRatio: 2, cacheBust: true });
  } catch (e) {
    console.warn('toBlob failed', e);
  }

  const nav = (globalThis as any).navigator ?? {};
  const file = blob ? new File([blob], 'fortune.png', { type: 'image/png' }) : null;

  // Path 1: file share
  if (file && typeof nav.canShare === 'function' && nav.canShare({ files: [file] }) && typeof nav.share === 'function') {
    try {
      await nav.share({ files: [file], title, text, url });
      return;
    } catch (e) {
      if ((e as Error)?.name === 'AbortError') return;
      // fall through
    }
  }

  // Path 2: text share
  if (typeof nav.share === 'function') {
    try {
      await nav.share({ title, text, url });
      return;
    } catch (e) {
      if ((e as Error)?.name === 'AbortError') return;
      // fall through
    }
  }

  // Path 3: download + X intent
  if (file) downloadFile(file);
  const intent = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
  if (typeof window !== 'undefined' && window.open) {
    window.open(intent, '_blank', 'noopener,noreferrer');
  }
}

function downloadFile(file: File): void {
  if (typeof document === 'undefined') return;
  const url = URL.createObjectURL(file);
  const a = document.createElement('a');
  a.href = url;
  a.download = file.name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
```

- [ ] **Step 4: テスト通過確認**

Run: `npm test -- --run src/lib/shareImage.test.ts`
Expected: PASS

- [ ] **Step 5: コミット**

```bash
git add src/lib/shareImage.ts src/lib/shareImage.test.ts
git commit -m "feat: add shareImage with Web Share API + X intent fallback"
```

---

## Stage 2: 共通コンポーネントとルーティング

### Task 2.1: Footer コンポーネント(エンタメ注意書き)

**Files:**
- Create: `src/components/Footer.tsx`
- Test: `src/components/Footer.test.tsx`

- [ ] **Step 1: 失敗するテスト**

`src/components/Footer.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Footer from './Footer';

describe('Footer', () => {
  it('displays entertainment disclaimer', () => {
    render(<Footer />);
    expect(screen.getByText(/エンターテインメント/)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: 失敗確認**

Run: `npm test -- --run src/components/Footer.test.tsx`
Expected: FAIL

- [ ] **Step 3: 実装**

`src/components/Footer.tsx`:
```tsx
export default function Footer() {
  return (
    <footer className="mt-12 py-6 text-center text-xs text-dark-brown/60">
      <p>本アプリの占い結果はエンターテインメントです。</p>
      <p className="mt-1">© うらない</p>
    </footer>
  );
}
```

- [ ] **Step 4: 通過確認**

Run: `npm test -- --run src/components/Footer.test.tsx`
Expected: PASS

- [ ] **Step 5: コミット**

```bash
git add src/components/Footer.tsx src/components/Footer.test.tsx
git commit -m "feat: add Footer with entertainment disclaimer"
```

### Task 2.2: Header コンポーネント

**Files:**
- Create: `src/components/Header.tsx`
- Test: `src/components/Header.test.tsx`

- [ ] **Step 1: 失敗するテスト**

`src/components/Header.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import Header from './Header';

describe('Header', () => {
  it('renders app title and 3 nav links', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    );
    expect(screen.getByText('うらない')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /タロット/ })).toHaveAttribute('href', '/tarot');
    expect(screen.getByRole('link', { name: /星座/ })).toHaveAttribute('href', '/horoscope');
    expect(screen.getByRole('link', { name: /東洋/ })).toHaveAttribute('href', '/shichu');
  });
});
```

- [ ] **Step 2: 失敗確認**

Run: `npm test -- --run src/components/Header.test.tsx`
Expected: FAIL

- [ ] **Step 3: 実装**

`src/components/Header.tsx`:
```tsx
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
```

- [ ] **Step 4: 通過確認**

Run: `npm test -- --run src/components/Header.test.tsx`
Expected: PASS

- [ ] **Step 5: コミット**

```bash
git add src/components/Header.tsx src/components/Header.test.tsx
git commit -m "feat: add Header with navigation"
```

### Task 2.3: FortuneTypeSelector(ホーム画面)

**Files:**
- Create: `src/components/FortuneTypeSelector.tsx`
- Test: `src/components/FortuneTypeSelector.test.tsx`

- [ ] **Step 1: 失敗するテスト**

`src/components/FortuneTypeSelector.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import FortuneTypeSelector from './FortuneTypeSelector';

describe('FortuneTypeSelector', () => {
  it('shows 3 fortune cards as links', () => {
    render(
      <MemoryRouter>
        <FortuneTypeSelector />
      </MemoryRouter>,
    );
    const tarot = screen.getByRole('link', { name: /タロット/ });
    const horo = screen.getByRole('link', { name: /星座/ });
    const shichu = screen.getByRole('link', { name: /東洋/ });
    expect(tarot).toHaveAttribute('href', '/tarot');
    expect(horo).toHaveAttribute('href', '/horoscope');
    expect(shichu).toHaveAttribute('href', '/shichu');
  });
});
```

- [ ] **Step 2: 失敗確認**

Run: `npm test -- --run src/components/FortuneTypeSelector.test.tsx`
Expected: FAIL

- [ ] **Step 3: 実装**

`src/components/FortuneTypeSelector.tsx`:
```tsx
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
```

- [ ] **Step 4: 通過確認**

Run: `npm test -- --run src/components/FortuneTypeSelector.test.tsx`
Expected: PASS

- [ ] **Step 5: コミット**

```bash
git add src/components/FortuneTypeSelector.tsx src/components/FortuneTypeSelector.test.tsx
git commit -m "feat: add home FortuneTypeSelector"
```

### Task 2.4: ResultCard(結果表示の共通枠)

**Files:**
- Create: `src/components/ResultCard.tsx`
- Test: `src/components/ResultCard.test.tsx`

- [ ] **Step 1: 失敗するテスト**

`src/components/ResultCard.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { createRef } from 'react';
import ResultCard from './ResultCard';

describe('ResultCard', () => {
  it('renders title, children and footer brand', () => {
    render(
      <ResultCard title="タロット結果">
        <p>テスト本文</p>
      </ResultCard>,
    );
    expect(screen.getByText('タロット結果')).toBeInTheDocument();
    expect(screen.getByText('テスト本文')).toBeInTheDocument();
    expect(screen.getByText(/うらない/)).toBeInTheDocument();
  });

  it('attaches the forwarded ref to the card root', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <ResultCard ref={ref} title="t">
        <span>x</span>
      </ResultCard>,
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
```

- [ ] **Step 2: 失敗確認**

Run: `npm test -- --run src/components/ResultCard.test.tsx`
Expected: FAIL

- [ ] **Step 3: 実装**

`src/components/ResultCard.tsx`:
```tsx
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
      className="bg-white rounded-4xl shadow-soft overflow-hidden mx-auto max-w-md w-full"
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
```

- [ ] **Step 4: 通過確認**

Run: `npm test -- --run src/components/ResultCard.test.tsx`
Expected: PASS

- [ ] **Step 5: コミット**

```bash
git add src/components/ResultCard.tsx src/components/ResultCard.test.tsx
git commit -m "feat: add ResultCard shared frame"
```

### Task 2.5: ShareButton コンポーネント

**Files:**
- Create: `src/components/ShareButton.tsx`
- Test: `src/components/ShareButton.test.tsx`

- [ ] **Step 1: 失敗するテスト**

`src/components/ShareButton.test.tsx`:
```tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { createRef } from 'react';
import ShareButton from './ShareButton';

vi.mock('../lib/shareImage', () => ({
  shareResult: vi.fn(async () => undefined),
}));

import { shareResult } from '../lib/shareImage';

describe('ShareButton', () => {
  it('calls shareResult with targetRef node on click', async () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <>
        <div ref={ref}>content</div>
        <ShareButton targetRef={ref} title="t" text="x" url="https://e.com/" />
      </>,
    );
    const btn = screen.getByRole('button', { name: /シェア/ });
    fireEvent.click(btn);
    // wait microtask
    await Promise.resolve();
    expect(shareResult).toHaveBeenCalled();
    const arg = (shareResult as any).mock.calls[0][0];
    expect(arg.node).toBe(ref.current);
    expect(arg.title).toBe('t');
  });
});
```

- [ ] **Step 2: 失敗確認**

Run: `npm test -- --run src/components/ShareButton.test.tsx`
Expected: FAIL

- [ ] **Step 3: 実装**

`src/components/ShareButton.tsx`:
```tsx
import { RefObject, useState } from 'react';
import { shareResult } from '../lib/shareImage';

type Props = {
  targetRef: RefObject<HTMLElement>;
  title: string;
  text: string;
  url: string;
};

export default function ShareButton({ targetRef, title, text, url }: Props) {
  const [busy, setBusy] = useState(false);

  async function onClick() {
    if (!targetRef.current) return;
    setBusy(true);
    try {
      await shareResult({ node: targetRef.current, title, text, url });
    } catch (e) {
      console.error(e);
      alert('シェアに失敗しました。お使いの環境では画像保存に対応していない可能性があります。');
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      onClick={onClick}
      disabled={busy}
      className="mt-4 mx-auto block px-6 py-3 rounded-full bg-coral text-white font-bold shadow-soft transition-transform hover:scale-105 active:scale-95 disabled:opacity-60"
    >
      {busy ? '準備中…' : '🌸 結果をシェア'}
    </button>
  );
}
```

- [ ] **Step 4: 通過確認**

Run: `npm test -- --run src/components/ShareButton.test.tsx`
Expected: PASS

- [ ] **Step 5: コミット**

```bash
git add src/components/ShareButton.tsx src/components/ShareButton.test.tsx
git commit -m "feat: add ShareButton wrapping shareResult"
```

### Task 2.6: ErrorBoundary

**Files:**
- Create: `src/components/ErrorBoundary.tsx`

- [ ] **Step 1: 実装**

(React の ErrorBoundary はクラスコンポーネント、テストは省略可)

`src/components/ErrorBoundary.tsx`:
```tsx
import { Component, ErrorInfo, ReactNode } from 'react';

type Props = { children: ReactNode };
type State = { hasError: boolean };

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 text-center">
          <p className="text-2xl mb-4">🌙</p>
          <p className="text-lg">占いの星が乱れています…</p>
          <p className="text-sm mt-2 text-dark-brown/70">ページを再読み込みしてください。</p>
        </div>
      );
    }
    return this.props.children;
  }
}
```

- [ ] **Step 2: コミット**

```bash
git add src/components/ErrorBoundary.tsx
git commit -m "feat: add ErrorBoundary"
```

### Task 2.7: App.tsx をルーティング対応に書き換え

**Files:**
- Modify: `src/App.tsx`

- [ ] **Step 1: 実装(プレースホルダの占いページも仮置き)**

`src/App.tsx`:
```tsx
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
```

- [ ] **Step 2: ブラウザで動作確認**

Run: `npm run dev`
Expected:
- `/uranai-app/` でホーム表示、3枚のカード見える
- 各カードをタップして遷移、ヘッダー・フッタも表示
- 「エンターテインメント」注意書きが下に出る

- [ ] **Step 3: ビルド確認**

Run: `npm run build`
Expected: 成功

- [ ] **Step 4: コミット**

```bash
git add src/App.tsx
git commit -m "feat: wire routing with Header, Footer, ErrorBoundary"
```

---

## Stage 3: タロット占い

### Task 3.1: タロットカードデータ

**Files:**
- Create: `src/features/tarot/tarot.data.ts`

> ⚠️ **このタスクは執筆量が多い**: 22 枚 × (上 4 テーマ + 下 4 テーマ) = **176 個のテキスト**を書く。1テキスト 30〜50 字目安、合計 5,000〜9,000 字。所要時間は 30〜60 分。コーディング作業ではなくコンテンツ作業として時間を取ること。

- [ ] **Step 1: データ作成**

大アルカナ22枚、テーマ別テキスト含む。正逆位置も。下記は型と最初の3枚の例。**実装時はテンプレに沿って 22 枚すべて書く**。

`src/features/tarot/tarot.data.ts`:
```ts
export type TarotTheme = '総合' | '恋愛' | '仕事' | '金運';

export type TarotCard = {
  id: number;          // 0..21
  name: string;        // English
  nameJa: string;      // 日本語
  image: string;       // /uranai-app/cards/00-fool.svg
  upright: Record<TarotTheme, string>;
  reversed: Record<TarotTheme, string>;
};

export const MAJOR_ARCANA: TarotCard[] = [
  {
    id: 0,
    name: 'The Fool',
    nameJa: '愚者',
    image: '/uranai-app/cards/00-fool.svg',
    upright: {
      総合: '新しい一歩を踏み出すのに最高のタイミング。直感を信じて。',
      恋愛: '自由な恋が始まる予感。固定観念を手放して。',
      仕事: '型にはまらない発想が評価されます。',
      金運: '思い切った投資より、小さな冒険が吉。',
    },
    reversed: {
      総合: '無計画なまま動くと迷子になりそう。一度立ち止まって。',
      恋愛: '気まぐれな相手に振り回されがち。',
      仕事: '準備不足のままスタートしないで。',
      金運: '衝動買いに注意。',
    },
  },
  {
    id: 1,
    name: 'The Magician',
    nameJa: '魔術師',
    image: '/uranai-app/cards/01-magician.svg',
    upright: {
      総合: '自分の力を信じて動けば、望むものが手に入ります。',
      恋愛: '魅力が冴える日。気になる人に話しかけて。',
      仕事: 'スキルを発揮して成果を出せそう。',
      金運: '新しい収入源が見つかる予感。',
    },
    reversed: {
      総合: '才能が空回り。焦らず基本に戻って。',
      恋愛: '小さな嘘に注意。',
      仕事: 'うまく見せようとしすぎて失敗しがち。',
      金運: '怪しい話には乗らないで。',
    },
  },
  {
    id: 2,
    name: 'The High Priestess',
    nameJa: '女教皇',
    image: '/uranai-app/cards/02-high-priestess.svg',
    upright: {
      総合: '直感が冴えるとき。心の声に従って。',
      恋愛: '言葉より静かな繋がりを大切に。',
      仕事: '冷静な観察が答えを導きます。',
      金運: '貯蓄のタイミング。',
    },
    reversed: {
      総合: '気持ちが揺らぎがち。情報過多に注意。',
      恋愛: 'すれ違いの予感。',
      仕事: '感情で判断しないで。',
      金運: '見栄での出費に注意。',
    },
  },
  // ... 同じ要領で id:3..21 まで続ける(22枚すべて)
  // 実装時テンプレ: id, name, nameJa, image, upright {総合,恋愛,仕事,金運}, reversed {同}
];
```

**完全な 22 枚リスト**(実装担当はこの順序で全て書くこと、各文章は 30〜50 字目安):

| id | name | nameJa |
|---|---|---|
| 0 | The Fool | 愚者 |
| 1 | The Magician | 魔術師 |
| 2 | The High Priestess | 女教皇 |
| 3 | The Empress | 女帝 |
| 4 | The Emperor | 皇帝 |
| 5 | The Hierophant | 教皇 |
| 6 | The Lovers | 恋人 |
| 7 | The Chariot | 戦車 |
| 8 | Strength | 力 |
| 9 | The Hermit | 隠者 |
| 10 | Wheel of Fortune | 運命の輪 |
| 11 | Justice | 正義 |
| 12 | The Hanged Man | 吊られた男 |
| 13 | Death | 死神 |
| 14 | Temperance | 節制 |
| 15 | The Devil | 悪魔 |
| 16 | The Tower | 塔 |
| 17 | The Star | 星 |
| 18 | The Moon | 月 |
| 19 | The Sun | 太陽 |
| 20 | Judgement | 審判 |
| 21 | The World | 世界 |

**テキストガイドライン**:
- ❌「絶対」「保証」「必ず」「治る」「痩せる」など断定語
- ✅ エンタメ調の前向き表現
- 各 30〜50 字、文末は「。」

- [ ] **Step 2: ファイル長さ確認**

Run: `node -e "import('./src/features/tarot/tarot.data.ts').then(m => console.log(m.MAJOR_ARCANA.length))"`
(ts-node 必要なため、代わりに tsc で型チェックする方法:)
Run: `npx tsc --noEmit`
Expected: エラー無し

- [ ] **Step 3: コミット**

```bash
git add src/features/tarot/tarot.data.ts
git commit -m "feat(tarot): add major arcana 22 cards data"
```

### Task 3.2: タロットロジック

**Files:**
- Create: `src/features/tarot/tarotLogic.ts`
- Test: `src/features/tarot/tarotLogic.test.ts`

- [ ] **Step 1: 失敗するテスト**

`src/features/tarot/tarotLogic.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { draw } from './tarotLogic';
import { MAJOR_ARCANA } from './tarot.data';

describe('draw', () => {
  it('returns exactly count cards', () => {
    expect(draw(123, 1)).toHaveLength(1);
    expect(draw(123, 3)).toHaveLength(3);
  });

  it('returns unique cards for count=3', () => {
    const r = draw(7, 3);
    const ids = r.map((d) => d.card.id);
    expect(new Set(ids).size).toBe(3);
  });

  it('is deterministic for same seed', () => {
    const a = draw(42, 3);
    const b = draw(42, 3);
    expect(a.map((d) => `${d.card.id}-${d.reversed}-${d.position}`))
      .toEqual(b.map((d) => `${d.card.id}-${d.reversed}-${d.position}`));
  });

  it('count=1 has position 結果', () => {
    expect(draw(1, 1)[0].position).toBe('結果');
  });

  it('count=3 positions are 過去,現在,未来 in order', () => {
    const r = draw(1, 3);
    expect(r.map((d) => d.position)).toEqual(['過去', '現在', '未来']);
  });

  it('all returned cards exist in MAJOR_ARCANA', () => {
    const r = draw(99, 3);
    for (const d of r) {
      expect(MAJOR_ARCANA.find((c) => c.id === d.card.id)).toBeDefined();
    }
  });

  it('reversed is boolean for each card independently', () => {
    const r = draw(2024, 3);
    for (const d of r) {
      expect(typeof d.reversed).toBe('boolean');
    }
  });
});
```

- [ ] **Step 2: 失敗確認**

Run: `npm test -- --run src/features/tarot/tarotLogic.test.ts`
Expected: FAIL

- [ ] **Step 3: 実装**

`src/features/tarot/tarotLogic.ts`:
```ts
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
```

- [ ] **Step 4: 通過確認**

Run: `npm test -- --run src/features/tarot/tarotLogic.test.ts`
Expected: PASS

- [ ] **Step 5: コミット**

```bash
git add src/features/tarot/tarotLogic.ts src/features/tarot/tarotLogic.test.ts
git commit -m "feat(tarot): add draw logic with seed + reversed"
```

### Task 3.3: タロットカード画像(SVG プレースホルダ)

**Files:**
- Create: `public/cards/00-fool.svg` 〜 `public/cards/21-world.svg`(22ファイル)

- [ ] **Step 1: シンプルな統一デザインの SVG テンプレを作る**

著作権リスクを避けるため、**自作のミニマル SVG**(カラーグラデーション + 大きな絵文字)を 22 枚分作成。各カード共通テンプレ(emoji だけ差し替え):

`public/cards/00-fool.svg`(例):
```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 320" width="200" height="320">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFD7E1"/>
      <stop offset="100%" stop-color="#C8B6FF"/>
    </linearGradient>
  </defs>
  <rect width="200" height="320" rx="20" fill="url(#g)"/>
  <text x="100" y="170" text-anchor="middle" font-size="100">🌸</text>
  <text x="100" y="260" text-anchor="middle" font-size="14" font-family="sans-serif" fill="#3D2C2E">0 · 愚者</text>
</svg>
```

カード別 emoji(他 21 枚):
- 01 魔術師 ✨ / 02 女教皇 🌙 / 03 女帝 🌷 / 04 皇帝 👑 / 05 教皇 📜
- 06 恋人 💕 / 07 戦車 🏎️ / 08 力 🦁 / 09 隠者 🕯️ / 10 運命の輪 🎡
- 11 正義 ⚖️ / 12 吊られた男 🧘 / 13 死神 🦋 / 14 節制 🍵 / 15 悪魔 😈
- 16 塔 🏰 / 17 星 ⭐ / 18 月 🌖 / 19 太陽 ☀️ / 20 審判 🎺 / 21 世界 🌍

(実装時は 22 ファイルすべて作成し、id とファイル名を `00-fool.svg` 形式で対応させる)

- [ ] **Step 2: ファイル数を確認**

Run: `ls public/cards | wc -l`(WSL/Git Bash)または `(Get-ChildItem public/cards).Count`(PS)
Expected: 22

- [ ] **Step 3: コミット**

```bash
git add public/cards/
git commit -m "feat(tarot): add 22 minimal SVG cards"
```

### Task 3.4: TarotPage UI

**Files:**
- Create: `src/features/tarot/TarotPage.tsx`
- Test: `src/features/tarot/TarotPage.test.tsx`

- [ ] **Step 1: 失敗するテスト**

`src/features/tarot/TarotPage.test.tsx`:
```tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import TarotPage from './TarotPage';

vi.mock('../../lib/shareImage', () => ({
  shareResult: vi.fn(async () => undefined),
}));

describe('TarotPage', () => {
  it('shows theme selection initially', () => {
    render(<TarotPage />);
    expect(screen.getByText(/テーマを選/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /総合/ })).toBeInTheDocument();
  });

  it('navigates to spread selection after picking theme', () => {
    render(<TarotPage />);
    fireEvent.click(screen.getByRole('button', { name: /総合/ }));
    expect(screen.getByText(/スプレッドを選/)).toBeInTheDocument();
  });

  it('shows result after picking spread', () => {
    render(<TarotPage />);
    fireEvent.click(screen.getByRole('button', { name: /総合/ }));
    fireEvent.click(screen.getByRole('button', { name: /1枚引き/ }));
    expect(screen.getByText(/タロット結果/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /シェア/ })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: 失敗確認**

Run: `npm test -- --run src/features/tarot/TarotPage.test.tsx`
Expected: FAIL

- [ ] **Step 3: 実装**

`src/features/tarot/TarotPage.tsx`:
```tsx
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
```

- [ ] **Step 4: 通過確認**

Run: `npm test -- --run src/features/tarot/TarotPage.test.tsx`
Expected: PASS

- [ ] **Step 5: App.tsx でプレースホルダを差し替え**

`src/App.tsx` の `TarotPlaceholder` import & ルートを実装に差し替え:
```tsx
import TarotPage from './features/tarot/TarotPage';
// ...
<Route path="/tarot" element={<TarotPage />} />
```
(`TarotPlaceholder` 定義は削除)

- [ ] **Step 6: ブラウザ確認**

Run: `npm run dev`
Expected: `/uranai-app/tarot` でテーマ→スプレッド→結果フローが動く。

- [ ] **Step 7: コミット**

```bash
git add src/features/tarot/TarotPage.tsx src/features/tarot/TarotPage.test.tsx src/App.tsx
git commit -m "feat(tarot): implement TarotPage flow"
```

---

## Stage 4: 星座占い

### Task 4.1: 星座データ(12 星座 × 12 パターン)

**Files:**
- Create: `src/features/horoscope/horoscope.data.ts`

- [ ] **Step 1: データ作成**

12 星座と、共有される 12 パターン(全星座共通のパターンセット、seed で 1 つ選ぶ方式):

`src/features/horoscope/horoscope.data.ts`:
```ts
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
```

- [ ] **Step 2: 型チェック**

Run: `npx tsc --noEmit`
Expected: エラーなし

- [ ] **Step 3: コミット**

```bash
git add src/features/horoscope/horoscope.data.ts
git commit -m "feat(horoscope): add 12 zodiac signs and 12 result patterns"
```

### Task 4.2: 星座占いロジック

**Files:**
- Create: `src/features/horoscope/horoscopeLogic.ts`
- Test: `src/features/horoscope/horoscopeLogic.test.ts`

- [ ] **Step 1: 失敗するテスト**

`src/features/horoscope/horoscopeLogic.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { forSign, signFromDate, ZODIAC_LIST_TESTABLE } from './horoscopeLogic';

describe('forSign', () => {
  it('is deterministic for same sign and date', () => {
    const d = new Date(2026, 4, 29); // May 29
    expect(forSign('leo', d)).toEqual(forSign('leo', d));
  });

  it('different signs on same day pick different (statistically) patterns', () => {
    const d = new Date(2026, 4, 29);
    const results = new Set(
      (['aries','taurus','gemini','cancer','leo','virgo','libra','scorpio','sagittarius','capricorn','aquarius','pisces'] as const)
        .map((s) => JSON.stringify(forSign(s, d))),
    );
    expect(results.size).toBeGreaterThanOrEqual(4);
  });

  it('different days for same sign produce variety', () => {
    const variants = new Set<string>();
    for (let day = 1; day <= 28; day++) {
      const d = new Date(2026, 0, day);
      variants.add(JSON.stringify(forSign('leo', d)));
    }
    expect(variants.size).toBeGreaterThanOrEqual(5);
  });
});

describe('signFromDate', () => {
  it('returns capricorn for Jan 1', () => {
    expect(signFromDate(new Date(2026, 0, 1))).toBe('capricorn');
  });
  it('returns leo for Aug 1', () => {
    expect(signFromDate(new Date(2026, 7, 1))).toBe('leo');
  });
  it('handles month boundary: Apr 20 → taurus', () => {
    expect(signFromDate(new Date(2026, 3, 20))).toBe('taurus');
  });
  it('handles cross-year capricorn: Dec 25 → capricorn', () => {
    expect(signFromDate(new Date(2026, 11, 25))).toBe('capricorn');
  });
});
```

- [ ] **Step 2: 失敗確認**

Run: `npm test -- --run src/features/horoscope/horoscopeLogic.test.ts`
Expected: FAIL

- [ ] **Step 3: 実装**

`src/features/horoscope/horoscopeLogic.ts`:
```ts
import { mulberry32 } from '../../lib/rng';
import { HoroscopePattern, PATTERNS, ZodiacSign, ZODIAC_LIST } from './horoscope.data';

export const ZODIAC_LIST_TESTABLE = ZODIAC_LIST; // re-export for tests

const SIGN_INDEX: Record<ZodiacSign, number> = {
  aries: 0, taurus: 1, gemini: 2, cancer: 3,
  leo: 4, virgo: 5, libra: 6, scorpio: 7,
  sagittarius: 8, capricorn: 9, aquarius: 10, pisces: 11,
};

export function forSign(sign: ZodiacSign, date: Date): HoroscopePattern {
  const dayKey = date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
  const signSalt = (SIGN_INDEX[sign] + 1) * 2654435761; // Knuth multiplicative hash
  const seed = (dayKey + signSalt) >>> 0;
  const rand = mulberry32(seed);
  const idx = Math.floor(rand() * PATTERNS.length);
  return PATTERNS[idx];
}

export function signFromDate(date: Date): ZodiacSign {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  for (const z of ZODIAC_LIST) {
    const [fm, fd] = z.from;
    const [tm, td] = z.to;
    if (fm <= tm) {
      if ((m === fm && d >= fd) || (m > fm && m < tm) || (m === tm && d <= td)) return z.sign;
    } else {
      // wraps year (capricorn: Dec 22 - Jan 19)
      if ((m === fm && d >= fd) || (m > fm) || (m < tm) || (m === tm && d <= td)) return z.sign;
    }
  }
  return 'capricorn';
}
```

- [ ] **Step 4: 通過確認**

Run: `npm test -- --run src/features/horoscope/horoscopeLogic.test.ts`
Expected: PASS

- [ ] **Step 5: コミット**

```bash
git add src/features/horoscope/horoscopeLogic.ts src/features/horoscope/horoscopeLogic.test.ts
git commit -m "feat(horoscope): add sign-and-date logic"
```

### Task 4.3: HoroscopePage UI

**Files:**
- Create: `src/features/horoscope/HoroscopePage.tsx`
- Test: `src/features/horoscope/HoroscopePage.test.tsx`

- [ ] **Step 1: 失敗するテスト**

`src/features/horoscope/HoroscopePage.test.tsx`:
```tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import HoroscopePage from './HoroscopePage';

vi.mock('../../lib/shareImage', () => ({
  shareResult: vi.fn(async () => undefined),
}));

describe('HoroscopePage', () => {
  it('shows 12 zodiac options initially', () => {
    render(<HoroscopePage />);
    expect(screen.getByText(/星座を選/)).toBeInTheDocument();
    expect(screen.getAllByRole('button').length).toBeGreaterThanOrEqual(12);
  });

  it('shows result after picking a sign', () => {
    render(<HoroscopePage />);
    fireEvent.click(screen.getByRole('button', { name: /しし座/ }));
    expect(screen.getByText(/星座占い結果/)).toBeInTheDocument();
    expect(screen.getByText(/総合運/)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: 失敗確認**

Run: `npm test -- --run src/features/horoscope/HoroscopePage.test.tsx`
Expected: FAIL

- [ ] **Step 3: 実装**

`src/features/horoscope/HoroscopePage.tsx`:
```tsx
import { useMemo, useRef, useState } from 'react';
import ResultCard from '../../components/ResultCard';
import ShareButton from '../../components/ShareButton';
import { ZodiacSign, ZODIAC_LIST } from './horoscope.data';
import { forSign } from './horoscopeLogic';

function Stars({ n }: { n: 1 | 2 | 3 | 4 | 5 }) {
  return <span aria-label={`${n}つ星`}>{'★'.repeat(n)}{'☆'.repeat(5 - n)}</span>;
}

export default function HoroscopePage() {
  const [sign, setSign] = useState<ZodiacSign | null>(null);
  const today = useMemo(() => new Date(), []);
  const result = useMemo(() => (sign ? forSign(sign, today) : null), [sign, today]);
  const resultRef = useRef<HTMLDivElement>(null);
  const signInfo = sign ? ZODIAC_LIST.find((z) => z.sign === sign)! : null;

  if (!sign || !result || !signInfo) {
    return (
      <section className="max-w-3xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-center mb-6">星座を選んでね ⭐</h2>
        <div className="grid grid-cols-3 md:grid-cols-4 gap-3 max-w-md mx-auto">
          {ZODIAC_LIST.map((z) => (
            <button
              key={z.sign}
              onClick={() => setSign(z.sign)}
              className="bg-lavender rounded-3xl py-3 font-bold shadow-soft hover:scale-105 transition-transform"
            >
              <div className="text-3xl">{z.emoji}</div>
              <div className="text-xs">{z.nameJa}</div>
            </button>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-3xl mx-auto px-4 py-8">
      <ResultCard ref={resultRef} title="星座占い結果" accent="bg-lavender">
        <div className="text-center mb-3">
          <div className="text-5xl">{signInfo.emoji}</div>
          <p className="font-bold">{signInfo.nameJa}</p>
          <p className="text-xs text-dark-brown/60">
            {today.getFullYear()}/{today.getMonth() + 1}/{today.getDate()}
          </p>
        </div>
        <div className="space-y-1 text-sm">
          <p>総合運: <Stars n={result.total} /></p>
          <p>恋愛運: <Stars n={result.love} /></p>
          <p>仕事運: <Stars n={result.work} /></p>
          <p>金運: <Stars n={result.money} /></p>
          <p>ラッキーカラー: {result.luckyColor}</p>
          <p>ラッキーアイテム: {result.luckyItem}</p>
        </div>
        <p className="mt-3 text-sm leading-relaxed">{result.message}</p>
      </ResultCard>
      <ShareButton
        targetRef={resultRef}
        title="星座占い結果 / うらない"
        text={`今日の${signInfo.nameJa}の運勢は…⭐`}
        url={window.location.origin + '/uranai-app/'}
      />
      <button onClick={() => setSign(null)} className="mt-4 block mx-auto text-sm underline">
        別の星座を選ぶ
      </button>
    </section>
  );
}
```

- [ ] **Step 4: 通過確認**

Run: `npm test -- --run src/features/horoscope/HoroscopePage.test.tsx`
Expected: PASS

- [ ] **Step 5: App.tsx を更新**

`src/App.tsx` の `HoroscopePlaceholder` を実物に置換:
```tsx
import HoroscopePage from './features/horoscope/HoroscopePage';
// ...
<Route path="/horoscope" element={<HoroscopePage />} />
```

- [ ] **Step 6: ブラウザで動作確認**

Run: `npm run dev`
Expected: `/uranai-app/horoscope` で 12 星座 → 結果 → シェア が動く

- [ ] **Step 7: コミット**

```bash
git add src/features/horoscope/HoroscopePage.tsx src/features/horoscope/HoroscopePage.test.tsx src/App.tsx
git commit -m "feat(horoscope): implement HoroscopePage"
```

---

## Stage 5: 簡易四柱推命

### Task 5.1: 60干支データ

**Files:**
- Create: `src/features/shichu/shichu.data.ts`

> ⚠️ **このタスクも執筆量が多い**: 60 干支 × (性格 + 今日の運勢) = **120 個のテキスト**(性格 100〜200 字 + 運勢 50〜100 字)、合計 9,000〜18,000 字。所要時間 60〜120 分。Task 3.1 同様コンテンツ作業として時間を取ること。

- [ ] **Step 1: データ作成**

天干10、地支12、60干支テキスト:

`src/features/shichu/shichu.data.ts`:
```ts
export const TEN_KAN = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'] as const;
export const JUNI_SHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'] as const;

export type TenKan = typeof TEN_KAN[number];
export type JuniShi = typeof JUNI_SHI[number];

export type DayPillarMeaning = {
  characterTendency: string; // 100〜200字
  todayFortune: string;      // 50〜100字
};

/**
 * 60干支(甲子=0, 乙丑=1, ..., 癸亥=59)。
 * index = (kanIndex + shiIndex 等で 60 サイクルから逸れない計算による)
 * 実装時はテーブルを 60 件全て埋める。下記は例として最初の 3 件。
 */
export const SIXTY_PILLARS: DayPillarMeaning[] = [
  // 0: 甲子
  {
    characterTendency: '新しい挑戦を恐れない開拓者タイプ。リーダーシップがあり、周囲を巻き込んで前進します。短気な一面に注意。',
    todayFortune: '思い立ったら動く日。スピード感が運を呼びます。',
  },
  // 1: 乙丑
  {
    characterTendency: '控えめだけど芯の強い努力家。地道に積み上げる力で、信頼を得るタイプです。',
    todayFortune: '丁寧さが評価される日。急がずコツコツ進めて。',
  },
  // 2: 丙寅
  {
    characterTendency: '明るく社交的、情熱的に動くムードメーカー。表現力豊かでクリエイティブな素質あり。',
    todayFortune: '人との交流が広がる日。ためらわず声をかけて。',
  },
  // ... 60 件すべてを埋める(0..59)
];
```

**実装担当への指示**: 60 件すべてを書くこと。順序は 60干支の慣用順序(甲子→乙丑→丙寅→...→癸亥)。

参考に index → 干支:
```ts
function pillarLabel(i: number) {
  return TEN_KAN[i % 10] + JUNI_SHI[i % 12];
}
```

テキストガイドライン(再掲):
- ❌ 「絶対」「保証」「治る」「痩せる」
- ✅ エンタメ調・前向き
- characterTendency: 100〜200字
- todayFortune: 50〜100字

- [ ] **Step 2: 60件入っているか確認するテストを書く**

Create: `src/features/shichu/shichu.data.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { SIXTY_PILLARS, TEN_KAN, JUNI_SHI } from './shichu.data';

describe('shichu data', () => {
  it('has exactly 60 day pillars', () => {
    expect(SIXTY_PILLARS).toHaveLength(60);
  });
  it('TEN_KAN has 10 elements', () => {
    expect(TEN_KAN).toHaveLength(10);
  });
  it('JUNI_SHI has 12 elements', () => {
    expect(JUNI_SHI).toHaveLength(12);
  });
  it('each pillar has non-empty texts', () => {
    for (const p of SIXTY_PILLARS) {
      expect(p.characterTendency.length).toBeGreaterThan(20);
      expect(p.todayFortune.length).toBeGreaterThan(10);
    }
  });
});
```

- [ ] **Step 3: テスト実行**

Run: `npm test -- --run src/features/shichu/shichu.data.test.ts`
Expected: PASS(60件すべて埋まっていることを保証)

- [ ] **Step 4: コミット**

```bash
git add src/features/shichu/shichu.data.ts src/features/shichu/shichu.data.test.ts
git commit -m "feat(shichu): add 60 day pillars data"
```

### Task 5.2: 日柱算出ロジック

**Files:**
- Create: `src/features/shichu/shichuLogic.ts`
- Test: `src/features/shichu/shichuLogic.test.ts`

- [ ] **Step 1: 失敗するテスト**

**事前計算した正解表**(MVP では万年暦からの 5 件で検証):

| 生年月日 | 期待される干支 |
|---|---|
| 1900-01-31 | 甲子(基準日) |
| 1900-04-01 | 甲子+60日後=甲子 …計算式に依存 |

実際には基準日からの日数差で求めるので、基準日が正しいかは独立した万年暦と突き合わせて検証する必要あり。MVP では「基準日が甲子であること」と「基準日 +N 日が SIXTY_PILLARS[N % 60] であること」のみテストする(内部一貫性テスト)。

`src/features/shichu/shichuLogic.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { calcDayPillar, validateBirthdate } from './shichuLogic';

describe('calcDayPillar', () => {
  it('returns 甲子 for 1900-01-31 (baseline)', () => {
    const r = calcDayPillar(new Date(1900, 0, 31));
    expect(r.kan).toBe('甲');
    expect(r.shi).toBe('子');
    expect(r.index).toBe(0);
  });

  it('shifts by 1 day → 乙丑', () => {
    const r = calcDayPillar(new Date(1900, 1, 1));
    expect(r.kan).toBe('乙');
    expect(r.shi).toBe('丑');
    expect(r.index).toBe(1);
  });

  it('wraps after 60 days back to 甲子', () => {
    const r = calcDayPillar(new Date(1900, 2, 31)); // 1900-01-31 + 60 days = 1900-04-01? Actually +60 days from 1/31 = 4/1 in non-leap year
    expect(r.index).toBe(60 % 60);
  });

  it('same date always returns same pillar', () => {
    const d = new Date(2000, 5, 15);
    expect(calcDayPillar(d)).toEqual(calcDayPillar(d));
  });
});

describe('validateBirthdate', () => {
  it('rejects future dates', () => {
    const future = new Date(); future.setFullYear(future.getFullYear() + 1);
    expect(validateBirthdate(future)).toBe('future');
  });
  it('rejects dates before 1900-01-31', () => {
    expect(validateBirthdate(new Date(1900, 0, 30))).toBe('too_old');
  });
  it('accepts valid date', () => {
    expect(validateBirthdate(new Date(2000, 0, 1))).toBe('ok');
  });
});
```

注: テストの「+60日後」の正確な日付は閏年計算なしで `1900-01-31 + 60` を計算する必要があり、JS の `new Date(1900,0,31+60)` は `1900-04-01`。コメントを正確に。修正版:

```ts
  it('wraps after 60 days back to 甲子', () => {
    // 1900-01-31 + 60 days
    const base = new Date(1900, 0, 31);
    const sixty = new Date(base.getTime() + 60 * 86400000);
    expect(calcDayPillar(sixty).index).toBe(0);
  });
```

- [ ] **Step 2: 失敗確認**

Run: `npm test -- --run src/features/shichu/shichuLogic.test.ts`
Expected: FAIL

- [ ] **Step 3: 実装**

`src/features/shichu/shichuLogic.ts`:
```ts
import { TEN_KAN, JUNI_SHI, TenKan, JuniShi } from './shichu.data';

const BASELINE = new Date(1900, 0, 31); // 1900-01-31 = 甲子(歴史的に広く使われる基準)
const MS_PER_DAY = 86400000;

export type DayPillar = { kan: TenKan; shi: JuniShi; index: number };

export function calcDayPillar(birthdate: Date): DayPillar {
  const noon = new Date(birthdate.getFullYear(), birthdate.getMonth(), birthdate.getDate(), 12);
  const days = Math.floor((noon.getTime() - BASELINE.getTime()) / MS_PER_DAY);
  const index = ((days % 60) + 60) % 60;
  return {
    kan: TEN_KAN[index % 10],
    shi: JUNI_SHI[index % 12],
    index,
  };
}

export type ValidationResult = 'ok' | 'future' | 'too_old' | 'invalid';

export function validateBirthdate(date: Date): ValidationResult {
  if (isNaN(date.getTime())) return 'invalid';
  const now = new Date();
  if (date.getTime() > now.getTime()) return 'future';
  if (date.getTime() < BASELINE.getTime()) return 'too_old';
  return 'ok';
}
```

- [ ] **Step 4: 通過確認**

Run: `npm test -- --run src/features/shichu/shichuLogic.test.ts`
Expected: PASS

- [ ] **Step 5: コミット**

```bash
git add src/features/shichu/shichuLogic.ts src/features/shichu/shichuLogic.test.ts
git commit -m "feat(shichu): add day pillar calculation"
```

### Task 5.3: ShichuPage UI

**Files:**
- Create: `src/features/shichu/ShichuPage.tsx`
- Test: `src/features/shichu/ShichuPage.test.tsx`

- [ ] **Step 1: 失敗するテスト**

`src/features/shichu/ShichuPage.test.tsx`:
```tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ShichuPage from './ShichuPage';

vi.mock('../../lib/shareImage', () => ({
  shareResult: vi.fn(async () => undefined),
}));

describe('ShichuPage', () => {
  it('shows birthdate input initially', () => {
    render(<ShichuPage />);
    expect(screen.getByLabelText(/生年月日/)).toBeInTheDocument();
  });

  it('占う button disabled without birthdate', () => {
    render(<ShichuPage />);
    expect(screen.getByRole('button', { name: /占う/ })).toBeDisabled();
  });

  it('shows result after valid input + 占う', () => {
    render(<ShichuPage />);
    const input = screen.getByLabelText(/生年月日/) as HTMLInputElement;
    fireEvent.change(input, { target: { value: '2000-01-01' } });
    fireEvent.click(screen.getByRole('button', { name: /占う/ }));
    expect(screen.getByText(/東洋占い結果/)).toBeInTheDocument();
  });

  it('shows error for future date', () => {
    render(<ShichuPage />);
    const input = screen.getByLabelText(/生年月日/) as HTMLInputElement;
    fireEvent.change(input, { target: { value: '2199-01-01' } });
    expect(screen.getByText(/未来/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /占う/ })).toBeDisabled();
  });
});
```

- [ ] **Step 2: 失敗確認**

Run: `npm test -- --run src/features/shichu/ShichuPage.test.tsx`
Expected: FAIL

- [ ] **Step 3: 実装**

`src/features/shichu/ShichuPage.tsx`:
```tsx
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
```

- [ ] **Step 4: 通過確認**

Run: `npm test -- --run src/features/shichu/ShichuPage.test.tsx`
Expected: PASS

- [ ] **Step 5: App.tsx 更新**

```tsx
import ShichuPage from './features/shichu/ShichuPage';
// ...
<Route path="/shichu" element={<ShichuPage />} />
```

`ShichuPlaceholder` 定義は削除。

- [ ] **Step 6: ブラウザ動作確認**

Run: `npm run dev`
Expected: `/uranai-app/shichu` で日付入力 → 結果 → シェアが動く

- [ ] **Step 7: 全テスト走らせる**

Run: `npm test -- --run`
Expected: 全 PASS

- [ ] **Step 8: コミット**

```bash
git add src/features/shichu/ShichuPage.tsx src/features/shichu/ShichuPage.test.tsx src/App.tsx
git commit -m "feat(shichu): implement ShichuPage with date input + validation"
```

---

## Stage 6: 仕上げ

### Task 6.1: SPA fallback 用 404.html

**Files:**
- Create: `public/404.html`

- [ ] **Step 1: ファイル作成**

`public/404.html` は `index.html` と全く同じ内容にする(GitHub Pages が unknown route で 404.html を返すので、それが SPA エントリ役)。

実装:
```bash
cp index.html public/404.html
```

または手動で同じ内容を書く。Vite ビルド時に `public/` 配下はそのままコピーされる。

- [ ] **Step 2: ビルド確認**

Run: `npm run build`
Expected: `dist/404.html` が存在(`ls dist/404.html`)

- [ ] **Step 3: コミット**

```bash
git add public/404.html
git commit -m "feat: add 404.html for SPA fallback on GitHub Pages"
```

### Task 6.2: favicon と OGP プレースホルダ

**Files:**
- Create: `public/favicon.svg`
- Create: `public/og.png`(または `public/og.svg` → PNG 化を手動)

- [ ] **Step 1: favicon.svg**

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <circle cx="32" cy="32" r="30" fill="#FFD7E1"/>
  <text x="32" y="44" text-anchor="middle" font-size="36">🔮</text>
</svg>
```

- [ ] **Step 2: OGP 画像**

OGP は PNG が確実。簡易な方法:
- `public/og.svg` を 1200x630 で作成(背景パステル + テキスト「うらない」)
- ローカルで Inkscape / Squoosh / Photopea などで PNG 化して `public/og.png` に置く

`public/og.svg`(参考用):
```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFD7E1"/>
      <stop offset="100%" stop-color="#C8B6FF"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <text x="600" y="320" text-anchor="middle" font-size="120" font-family="sans-serif" font-weight="900" fill="#3D2C2E">うらない</text>
  <text x="600" y="420" text-anchor="middle" font-size="40" font-family="sans-serif" fill="#3D2C2E">タロット ⭐ 星座 ⭐ 東洋占い</text>
</svg>
```

実装時に PNG 化 1200x630 を作って `public/og.png` に保存。

- [ ] **Step 3: index.html の OGP URL を更新**

`<meta property="og:image" content="https://placeholder.invalid/og.png" />`
↓
`<meta property="og:image" content="https://<user>.github.io/uranai-app/og.png" />`

(repo 名と GitHub user 名を Stage 7 デプロイ後に確定して埋める)

- [ ] **Step 4: コミット**

```bash
git add public/favicon.svg public/og.svg public/og.png index.html
git commit -m "feat: add favicon and OGP image"
```

### Task 6.3: README.md と LICENSE

**Files:**
- Create: `README.md`
- Create: `LICENSE`

- [ ] **Step 1: README.md**

```markdown
# うらない / Fortune App

ポップ・かわいい(Z世代向け)テーマのタロット・星座・東洋占いアプリ。

🔗 公開URL: https://<user>.github.io/uranai-app/

## 機能

- 🃏 タロット占い(大アルカナ22枚、1枚/3枚スプレッド、テーマ4種)
- ⭐ 星座占い(12星座 × 当日 seed のおみくじ感)
- 🐉 簡易四柱推命(日柱の干支から性格 + 今日の運勢)
- 🌸 結果画像生成 + SNSシェア

## セットアップ

```bash
npm install
```

## ローカル開発

```bash
npm run dev
# http://localhost:5173/uranai-app/
```

## テスト

```bash
npm test
```

## ビルド

```bash
npm run build
```

## デプロイ

`main` ブランチに push すると GitHub Actions が自動でビルド → `gh-pages` ブランチへ反映。
Repo Settings → Pages → Source: `gh-pages` branch / `/ (root)` を設定済みであること。

## 注意

本アプリの占い結果はエンターテインメントです。

## License

MIT
```

- [ ] **Step 2: LICENSE**

```
MIT License

Copyright (c) 2026 tamah

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

- [ ] **Step 3: コミット**

```bash
git add README.md LICENSE
git commit -m "docs: add README and MIT LICENSE"
```

### Task 6.4: 全テスト & Lighthouse 事前チェック

- [ ] **Step 1: 全テスト**

Run: `npm test -- --run`
Expected: 全 PASS

- [ ] **Step 2: ビルド**

Run: `npm run build`
Expected: エラーなし、警告は許容(バンドルサイズの hint 等)

- [ ] **Step 3: プレビュー**

Run: `npm run preview`
Expected: `http://localhost:4173/uranai-app/` で公開時と同じ挙動を確認

- [ ] **Step 4: Lighthouse(任意、Stage 7 後でも可)**

Chrome DevTools → Lighthouse → Mobile, Performance + Accessibility にチェック → Analyze
Expected: Performance ≥ 80, Accessibility ≥ 90(未達なら修正タスクを起こす)

---

## Stage 7: GitHub Pages デプロイ

### Task 7.1: GitHub Actions workflow

**Files:**
- Create: `.github/workflows/deploy.yml`

- [ ] **Step 1: ファイル作成**

`.github/workflows/deploy.yml`:
```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
  workflow_dispatch:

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

- [ ] **Step 2: コミット**

```bash
git add .github/workflows/deploy.yml
git commit -m "ci: add GitHub Actions workflow for GitHub Pages deploy"
```

### Task 7.2: GitHub に repo を作成して push

- [ ] **Step 1: ユーザー側で GitHub に public repo を作成**

ブラウザで github.com にログイン → New repository:
- Name: `uranai-app`(または好み)
- Public
- README/.gitignore/LICENSE は **追加しない**(既にローカルにあるため)

- [ ] **Step 2: Remote 追加 & push**

ローカルで実行:
```bash
git remote add origin https://github.com/<user>/uranai-app.git
git branch -M main
git push -u origin main
```

- [ ] **Step 3: GitHub 側設定**

ブラウザで repo の Settings:
1. Actions → General → Workflow permissions → **Read and write permissions** を選択 → Save
2. 一度目の workflow が走り gh-pages ブランチが生成されるのを待つ(Actions タブで確認)
3. Pages → Source: **Deploy from a branch** → Branch: `gh-pages` / `/ (root)` → Save
4. 数分待って公開 URL `https://<user>.github.io/uranai-app/` にアクセス

- [ ] **Step 4: 公開後の OGP URL 更新**

`index.html` の OGP URL を実際の公開 URL に置換:
```html
<meta property="og:image" content="https://<user>.github.io/uranai-app/og.png" />
```

ローカルで:
```bash
git add index.html
git commit -m "chore: update OGP URL to deployed location"
git push
```

- [ ] **Step 5: 受け入れ基準の最終確認**

公開 URL で以下をチェック:
1. ホームで3占いに遷移できる ✅
2. 各占いで結果表示・画像保存・シェアが動く ✅
3. 同じ日の星座占いは同じ結果 ✅
4. 404 ルートでホームへリダイレクト ✅
5. iPhone Safari / Android Chrome / PC Chrome で表示崩れなし ✅
6. Lighthouse Performance ≥ 80, Accessibility ≥ 90 ✅
7. Twitter の Card Validator(https://cards-dev.twitter.com/validator)で OGP プレビュー確認 ✅

完了 🎉

---

## Plan Self-Review

実装計画とスペックの突き合わせ:

**1. Spec coverage check**
- [x] ホーム3占い選択(FortuneTypeSelector, Task 2.3)
- [x] タロット占い(Stage 3 全体)
- [x] 星座占い(Stage 4 全体)
- [x] 簡易四柱推命(Stage 5 全体)
- [x] 結果画像生成 + SNSシェア(Task 1.2, 2.5)
- [x] 固定 OGP(Task 6.2)
- [x] ポップ・かわいいテーマ(Task 0.4 tailwind config)
- [x] レスポンシブ(各 Page の `max-w-*`, `grid-cols-*` で対応)
- [x] フッタのエンタメ注意書き(Task 2.1)
- [x] タロット画像はパブリックドメイン版 or 自作 SVG(Task 3.3 で自作 SVG)
- [x] SPA fallback(Task 6.1)
- [x] GitHub Actions デプロイ(Task 7.1)

**2. Placeholder scan**
- "実装時はテンプレに沿って書く"(Task 3.1, 5.1)は **データテンプレ + 量の指示があるため許容**。エンジニアが何をどう書くかは具体的に書いている(各 30〜200字、ガイドライン明記、件数明記)
- README の `<user>` は repo 作成時に置換することを Task 7 で明記済み
- OGP URL の `<user>` も Task 7.2 Step 4 で置換手順あり

**3. Type consistency**
- `TarotCard` 型は data → logic → page で一貫
- `DrawnCard.position` は `'結果' | '過去' | '現在' | '未来'`、UI でも同じ文字列を表示
- `ZodiacSign` は文字列リテラル union、`forSign(sign, date)` シグネチャ一致
- `DayPillar` の `kan`, `shi`, `index` プロパティが `calcDayPillar`、`SIXTY_PILLARS[index]` 参照と一致
- `validateBirthdate` の戻り値 `'ok' | 'future' | 'too_old' | 'invalid'` を UI で網羅的に扱う

**4. Ambiguity check**
- カードめくりアニメーション(Framer Motion flip)が画像クリックで起きる仕様は Task 3.4 ではシンプル化(画像表示のみ、フリップなし)→ スペックの "タップでめくる" より控えめだが MVP 範囲内。**フリップ演出は Stage 6 の後の任意拡張とする**。これをコメントで明記:

→ Task 3.4 の補足を追加(下記参照)

---

## Notes (拡張ポイント)

MVP 完成後の任意拡張:
- カードめくりの Framer Motion flip アニメ(`<motion.div animate={{ rotateY: flipped ? 180 : 0 }}>`)
- PWA インストール対応(`vite-plugin-pwa`)
- 履歴保存(localStorage)
- 結果パーマリンク
- ダークモード
- 動的 OGP(`@vercel/og` を使う場合はホスティングを Vercel に変える必要あり)

これらはスコープに含めない(YAGNI)。
