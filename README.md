# User Admin Dashboard

ユーザー管理ダッシュボードアプリケーション。

JSONPlaceholder APIを利用して、ユーザーの一覧表示・詳細閲覧・編集機能を提供します。

## 技術スタック

- React + TypeScript (Vite)
- Chakra UI
- React Router
- Axios

## ディレクトリ構成

```
src/
├── domain/
│   ├── models/      # Entity / ValueObject
│   ├── services/    # ドメインサービス（必要な時だけ）
│   └── errors/      # ドメインエラー
├── features/
│   └── todo/
│       ├── ui/      # Reactコンポーネント
│       ├── store/   # state（zustand等） / hooks
│       ├── api/     # fetch関数
│       └── mappers/ # API ⇄ Domain 変換
├── shared/
│   ├── lib/         # utils, fetcher, dateなど
│   └── ui/          # 共通UIコンポーネント
└── main.tsx
```

## セットアップ

```bash
npm install
npm run dev
```
