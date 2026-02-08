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
├── domain/          # ドメインモデル（型定義）
├── application/     # ユースケース（カスタムフック）
├── infrastructure/  # 外部API通信
├── presentation/    # UI層
│   ├── auth/        # 認証
│   ├── home/        # ホーム
│   ├── user/        # ユーザー管理
│   ├── setting/     # 設定
│   ├── error/       # エラーページ
│   ├── layout/      # レイアウト
│   ├── shared/      # 共通コンポーネント・フック
│   └── router/      # ルーティング
└── theme/           # テーマ設定
```

## セットアップ

```bash
npm install
npm run dev
```
