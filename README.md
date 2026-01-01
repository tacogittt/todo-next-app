# TODO Next.js App

モダンなデザインの日本語対応TODOアプリケーション。Next.js + TypeScript + Tailwind CSSで構築されたプロフェッショナルなタスク管理ツールです。

![TODO Next.js App](https://img.shields.io/badge/Next.js-16.1.1-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=for-the-badge&logo=tailwind-css)

## ✨ 主な機能

- ✅ **TODO管理** - 追加・編集・削除・完了切替
- 🔍 **フィルタリング** - すべて/進行中/完了済み
- 🌗 **ダークモード** - ライト/ダークテーマ切替
- 💾 **データ永続化** - LocalStorageで自動保存
- 🎨 **モダンUI** - グラスモーフィズムデザイン
- ✨ **アニメーション** - スムーズな画面遷移
- 📱 **レスポンシブ** - スマホ・タブレット・PC対応
- ⌨️ **キーボード操作** - Enter/Escape/ダブルクリック
- ♿ **アクセシビリティ** - ARIA属性対応

## 🚀 デモ

[Live Demo](https://your-demo-url.vercel.app) ← デプロイ後に更新

## 📸 スクリーンショット

### ライトモード
モダンで明るいインターフェース。紫のグラデーション背景とグラスモーフィズムデザイン。

### ダークモード
目に優しいダークテーマ。夜間の作業に最適。

## 🛠️ 技術スタック

| 技術 | 説明 |
|------|------|
| **Next.js 16** | React フレームワーク（App Router） |
| **TypeScript** | 型安全性の確保 |
| **Tailwind CSS** | ユーティリティファーストCSS |
| **React Hooks** | カスタムフック（useTodos, useDarkMode） |
| **LocalStorage API** | クライアント側データ永続化 |

## 📦 セットアップ

### 前提条件

- Node.js 18以上
- npm または yarn

### インストール

```bash
# リポジトリをクローン
git clone https://github.com/tacogittt/todo-next-app.git
cd todo-next-app

# 依存関係をインストール
npm install

# 開発サーバーを起動
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

### ビルド

```bash
# プロダクションビルド
npm run build

# プロダクションサーバー起動
npm start
```

## 📁 プロジェクト構造

```
todo-next/
├── app/
│   ├── layout.tsx          # ルートレイアウト
│   ├── page.tsx            # メインページ（TODOアプリ）
│   └── globals.css         # グローバルスタイル・アニメーション
├── components/
│   ├── TodoInput.tsx       # TODO入力フォーム
│   ├── FilterButtons.tsx   # フィルターボタン
│   ├── TodoItem.tsx        # TODOアイテム
│   └── TodoList.tsx        # TODOリスト
├── hooks/
│   ├── useTodos.ts         # TODO管理ロジック
│   └── useDarkMode.ts      # ダークモード切替
├── types/
│   └── todo.ts             # TypeScript型定義
├── public/                 # 静的ファイル
├── next.config.ts          # Next.js設定
├── tailwind.config.ts      # Tailwind CSS設定
├── tsconfig.json           # TypeScript設定
└── package.json            # 依存関係
```

## 🎮 使い方

### 基本操作

1. **TODO追加**: 入力欄にタスクを入力して「追加」ボタンまたはEnterキー
2. **完了マーク**: チェックボックスをクリック
3. **編集**: タスクをダブルクリック、またはホバー時の✏️ボタン
4. **削除**: ホバー時の🗑️ボタン

### フィルター

- **すべて**: 全タスクを表示
- **進行中**: 未完了のタスクのみ表示
- **完了済み**: 完了したタスクのみ表示

### その他

- **ダークモード切替**: 右上の☀️/🌙アイコン
- **完了済み削除**: 下部の「完了済みを削除」ボタン

### キーボードショートカット

- `Enter` - TODO追加/編集保存
- `Escape` - 編集キャンセル
- `ダブルクリック` - 編集開始

## 🎨 デザイン特徴

### グラスモーフィズム
- 半透明の背景
- backdrop-filterによるぼかし効果
- 重なり合う層の美しい表現

### アニメーション
- スライドインアニメーション（追加時）
- スライドアウトアニメーション（削除時）
- ホバーエフェクト
- スムーズな状態遷移

### カラーパレット
- **ライトモード**: 紫のグラデーション背景
- **ダークモード**: グレー/ブラックの洗練された背景
- **アクセント**: 紫（#667eea - #764ba2）

## 🔧 開発

### カスタマイズ

**色の変更** - `tailwind.config.ts`
```typescript
theme: {
  extend: {
    colors: {
      // カスタムカラーを追加
    },
  },
},
```

**アニメーション** - `app/globals.css`
```css
@keyframes yourAnimation {
  /* カスタムアニメーション */
}
```

### Lint & Format

```bash
# ESLint実行
npm run lint

# TypeScriptエラーチェック
npx tsc --noEmit
```

## 📝 ライセンス

MIT License - 自由に使用・改変・配布可能

## 🤝 コントリビューション

プルリクエスト歓迎！バグ報告や機能提案はIssueでお願いします。

## 🔗 リンク

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🙏 謝辞

このプロジェクトは以下の技術・デザインパターンを参考にしています：
- Next.js App Router
- Tailwind CSS glassmorphism design
- React Hooks best practices

---

Made with ❤️ using Next.js + TypeScript + Tailwind CSS

🤖 Generated with [Claude Code](https://claude.com/claude-code)
