# AI Skill Check

AIに関するスキルレベルを3分で可視化するWebアプリケーション。

5つの質問に自由記述で回答すると、Gemini AIが多角的に評価し、スコア・強み・改善点をパーソナライズされたフィードバックとして返します。

## 主な機能

- **AIスキル診断** — プロンプトエンジニアリング、AI基礎知識、アーキテクチャ、倫理、戦略の5カテゴリで評価
- **AIレビュー** — Gemini APIによる回答の多角的分析（正確性・深さ・実用性・明瞭性）
- **スコア可視化** — レーダーチャートによるカテゴリ別スコア表示
- **パーソナライズドフィードバック** — 強み・改善点の具体的な提示
- **モバイル対応** — モバイルファーストのレスポンシブデザイン

## 技術スタック

| カテゴリ | 技術 |
|---|---|
| フレームワーク | Next.js 16 (App Router) |
| 言語 | TypeScript |
| スタイリング | Tailwind CSS v4 + shadcn/ui |
| 認証 | Supabase Auth (Email / Google OAuth) |
| データベース | Supabase (PostgreSQL) + Prisma |
| AI | Gemini API (Google Generative AI SDK) |
| チャート | Recharts |
| アニメーション | Framer Motion |
| デプロイ | Vercel |

## セットアップ

### 前提条件

- Node.js 20+
- [Supabase](https://supabase.com/) アカウント
- [Google AI Studio](https://aistudio.google.com/) API キー

### 1. リポジトリのクローンと依存関係のインストール

```bash
cd ai-skill-assessment
npm install
```

### 2. 環境変数の設定

```bash
cp .env.example .env.local
```

`.env.local` を編集して各値を設定:

```env
# Supabase (プロジェクト設定 > API から取得)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Database (Supabase > Settings > Database から取得)
DATABASE_URL=postgresql://postgres:password@db.your-project.supabase.co:5432/postgres

# Google Gemini
GEMINI_API_KEY=your-gemini-api-key
```

### 3. Supabase の設定

1. [Supabase](https://supabase.com/) で新規プロジェクトを作成
2. **Authentication > Providers** で Email と Google を有効化
3. Google OAuth を使う場合は [Google Cloud Console](https://console.cloud.google.com/) でOAuthクライアントIDを取得し、Supabase に設定

### 4. データベースのセットアップ

```bash
npx prisma generate
npx prisma db push
```

### 5. 開発サーバーの起動

```bash
npm run dev
```

http://localhost:3000 で開きます。

## プロジェクト構成

```
src/
├── app/
│   ├── page.tsx                         # ランディングページ
│   ├── (auth)/
│   │   ├── login/page.tsx               # ログイン
│   │   └── signup/page.tsx              # サインアップ
│   ├── auth/callback/route.ts           # OAuth コールバック
│   ├── (dashboard)/
│   │   ├── dashboard/page.tsx           # ダッシュボード
│   │   └── assessment/
│   │       ├── start/page.tsx           # 診断開始
│   │       ├── quiz/page.tsx            # 質問回答
│   │       └── result/[id]/page.tsx     # 結果表示
│   └── api/assessments/route.ts         # AI評価 API
├── components/
│   ├── layout/                          # Header, Footer, BottomNav
│   ├── assessment/                      # ScoreCircle, SkillBadge, ReviewCard
│   └── ui/                              # shadcn/ui コンポーネント
├── lib/
│   ├── ai/evaluate.ts                   # Gemini API 連携
│   ├── supabase/                        # Supabase クライアント
│   ├── questions.ts                     # 質問データ・定数
│   └── env.ts                           # 環境変数バリデーション
└── middleware.ts                         # 認証ミドルウェア
```

## 利用フロー

```
ランディングページ → サインアップ/ログイン → ダッシュボード
  → 「診断を開始する」 → 5つの質問に回答 → AI評価
  → スコア・レーダーチャート・フィードバック表示
```

## スクリプト

| コマンド | 説明 |
|---|---|
| `npm run dev` | 開発サーバー起動 |
| `npm run build` | プロダクションビルド |
| `npm run start` | プロダクションサーバー起動 |
| `npm run lint` | ESLint 実行 |

## ライセンス

MIT
