# うらない / Fortune App

ポップ・かわいい(Z世代向け)テーマのタロット・星座・東洋占いアプリ。

🔗 公開URL: https://<user>.github.io/uranai-app/  (Stage 7 デプロイ後に確定)

## 機能

- 🃏 タロット占い (大アルカナ22枚、1枚/3枚スプレッド、テーマ4種)
- ⭐ 星座占い (12星座 × 当日 seed のおみくじ感)
- 🐉 簡易四柱推命 (日柱の干支から性格 + 今日の運勢)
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
npm test            # watch mode
npm test -- --run   # single run (CI)
```

## ビルド

```bash
npm run build
```

## デプロイ

`main` ブランチに push すると GitHub Actions が自動でビルド → `gh-pages` ブランチへ反映。
Repo Settings → Pages → Source: `gh-pages` branch / `/ (root)` を設定済みであること。

## OGP 画像について

`public/og.svg` がベース。最大互換性のため PNG 化(1200x630)推奨。
変換方法は `public/og.png.MANUAL` を参照(該当ファイルがあれば)。

## 注意

本アプリの占い結果はエンターテインメントです。

## License

MIT
