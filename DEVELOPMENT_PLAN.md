# AI Skill Assessment - 開発プラン

## プロジェクト概要

AIスキル診断アプリ。5問の自由記述質問にGoogle Gemini APIが評価を返し、スキルレベルを判定する。

**Tech Stack**: Next.js 16.1.6 + React 19 + TypeScript / Supabase Auth (SSR) + PostgreSQL / Prisma 7.3.0 (adapter-based) / Google Generative AI (Gemini 2.0 Flash) / Tailwind CSS 4 + shadcn/ui + Framer Motion + Recharts

---

## 現在の実装状況（2025-02-07時点）

### 完了済み

- [x] Supabase認証（メール/Google OAuth、ログイン/サインアップ/ログアウト）
- [x] パスワードリセット機能（`/forgot-password`）
- [x] Prisma 7.x セットアップ（PrismaPg adapter、`prisma db push` 完了）
- [x] 5テーブルDB設計（profiles, questions, assessments, answers, reviews）
- [x] 型定義統一（`src/types/assessment.ts`）
- [x] API DB永続化（POST /api/assessments でPrismaトランザクション）
- [x] グレースフルデグラデーション（DB接続失敗時 → sessionStorageフォールバック）
- [x] AI評価のエラーハンドリング（Zodバリデーション、3回リトライ、指数バックオフ）
- [x] 環境変数バリデーション（`src/lib/env.ts` Zodスキーマ）
- [x] ダッシュボード（履歴表示、カテゴリ一覧）
- [x] レポートページ（スコア推移グラフ、履歴一覧）
- [x] 設定ページ（プロフィール編集、パスワード変更、テーマ切替）
- [x] ユーザーメニュー（ドロップダウン、ログアウト）
- [x] OAuth callbackでProfile自動作成
- [x] 利用規約・プライバシーポリシー（静的ページ）
- [x] 設定ファイル化（`src/lib/config.ts`）
- [x] Tailwind動的クラス修正（カラーマッピングオブジェクト方式）

### 既知のバグ・要修正事項（最優先）

#### BUG-1: Profile未作成による外部キー制約エラー
- **症状**: `Foreign key constraint violated on assessments_user_id_fkey`
- **原因**: メールサインアップ時、`auth/callback` を通らずにログインするケースがある。その場合profilesテーブルにレコードが存在しないため、assessment作成時に外部キー制約に違反する
- **修正方針**: POST `/api/assessments` の冒頭で `profile.upsert()` を実行し、Profileが確実に存在するようにする。または middleware レベルで未作成を検知する
- **対象ファイル**: `src/app/api/assessments/route.ts`

#### BUG-2: Gemini API無料枠クォータ超過
- **症状**: 429 Too Many Requests（日次クォータ limit: 0）
- **原因**: 1診断=5問を並列リクエスト → 無料枠の日次制限に到達。リトライが更にリクエストを増加
- **修正方針**:
  - (a) 並列→直列実行に変更し、リクエスト間に遅延を入れる
  - (b) レート制限を実装（ユーザーあたり1日N回まで）
  - (c) 有料プランに移行するか、APIキーを新しいプロジェクトで取り直す
- **対象ファイル**: `src/app/api/assessments/route.ts`, `src/lib/ai/evaluate.ts`

#### BUG-3: DB接続文字列の管理
- **現状**: `.env` と `.env.local` の両方に `DATABASE_URL` が存在する可能性
- **正しい構成**:
  ```
  # .env.local
  DATABASE_URL=postgresql://...@aws-1-ap-northeast-1.pooler.supabase.com:6543/postgres?pgbouncer=true  # アプリ実行用（Pooler）
  DIRECT_URL=postgresql://...@aws-1-ap-northeast-1.pooler.supabase.com:5432/postgres  # マイグレーション用（Session mode）
  ```
- **注意**: `prisma.config.ts` は `DIRECT_URL ?? DATABASE_URL` を使用（マイグレーション時に直接接続を優先）

---

## 開発フェーズ

### Phase A: バグ修正（最優先）

| # | タスク | 対象ファイル | 概要 |
|---|--------|-------------|------|
| A-1 | Profile自動作成の保証 | `src/app/api/assessments/route.ts` | Assessment作成前にprofile.upsertを実行 |
| A-2 | Gemini APIリクエスト最適化 | `src/app/api/assessments/route.ts`, `src/lib/ai/evaluate.ts` | 並列→直列（遅延付き）、またはバッチプロンプト化 |
| A-3 | DB接続の安定化確認 | `.env.local` | Pooler接続+pgbouncerパラメータの確認 |

### Phase B: テスト・品質向上

| # | タスク | 対象ファイル | 概要 |
|---|--------|-------------|------|
| B-1 | Vitest導入 | `vitest.config.ts`, `package.json` | テストフレームワークセットアップ |
| B-2 | ユニットテスト | `__tests__/` | `calculateSkillLevel()`, APIバリデーション, ScoreCircle等 |
| B-3 | レート制限 | `src/lib/rate-limit.ts` (新規) | ユーザーあたり1分1回/1時間5回 |
| B-4 | アクセシビリティ | 各コンポーネント | ARIA属性、フォーカス管理、キーボードナビ |

### Phase C: 機能拡張

| # | タスク | 対象ファイル | 概要 |
|---|--------|-------------|------|
| C-1 | 質問のDB管理 | `prisma/seed.ts` (新規) | SEED_QUESTIONSをDBに投入、API経由で動的取得 |
| C-2 | 追加質問セット | `prisma/schema.prisma` | QuestionSetモデル追加、カテゴリ別・難易度別 |
| C-3 | 結果共有機能 | `src/app/api/og/route.tsx` (新規) | OGP画像動的生成（next/og）、SNSシェアボタン |
| C-4 | 管理者ダッシュボード | `src/app/(admin)/` (新規) | スコア分布、質問別平均、利用統計 |
| C-5 | 診断の途中保存 | 複数ファイル | Assessment.status "in_progress" を活用 |
| C-6 | /contactページ | `src/app/(static)/contact/page.tsx` (新規) | フッターリンクの接続先 |

---

## プロジェクト構造

```
src/
├── app/
│   ├── (auth)/          # ゲスト向け: login, signup, forgot-password
│   ├── (dashboard)/     # 認証必須: dashboard, assessment/*, reports, settings
│   ├── (static)/        # 静的: terms, privacy
│   ├── api/
│   │   ├── assessments/       # POST(診断実行), GET(履歴)
│   │   │   └── [id]/          # GET(結果詳細)
│   │   └── profile/           # GET/PATCH
│   └── auth/callback/         # OAuth callback + Profile upsert
├── components/
│   ├── assessment/      # score-circle, skill-badge, review-card
│   ├── layout/          # header, footer, bottom-nav, user-menu
│   ├── reports/         # score-chart
│   └── ui/              # shadcn/ui コンポーネント群
├── lib/
│   ├── ai/evaluate.ts   # Gemini API呼び出し、Zodバリデーション、リトライ
│   ├── supabase/        # client.ts (ブラウザ), server.ts (サーバー)
│   ├── prisma.ts        # PrismaClient (PrismaPg adapter)
│   ├── questions.ts     # SEED_QUESTIONS, CATEGORY_LABELS, SKILL_LEVEL_LABELS
│   ├── config.ts        # スコアリング基準、AIモデル設定
│   ├── env.ts           # Zod環境変数バリデーション
│   └── utils.ts         # cn() ユーティリティ
├── types/
│   └── assessment.ts    # EvaluationResult, ReviewResult, AssessmentResult
├── generated/prisma/    # Prisma自動生成
└── middleware.ts        # 認証保護ルーティング
```

## DBスキーマ

```
Profile (profiles)        1 ←──→ N  Assessment (assessments)
                                     1 ←──→ N  Answer (answers)
Question (questions)      1 ←──→ N  Answer     1 ←──→ 1  Review (reviews)
```

- **Profile**: id(UUID=Supabase user.id), email, displayName, avatarUrl
- **Question**: title, description, category, difficulty, orderIndex [@@unique(category, orderIndex)]
- **Assessment**: userId(FK→Profile), status, totalScore, skillLevel, completedAt
- **Answer**: assessmentId(FK), questionId(FK), userAnswer [@@unique(assessmentId, questionId)]
- **Review**: answerId(FK, unique), aiModel, score, feedback, strengths[], improvements[], rawResponse(JSON)

## 環境変数

```
NEXT_PUBLIC_SUPABASE_URL=          # Supabaseプロジェクト URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=     # Supabase Anon Key
SUPABASE_SERVICE_ROLE_KEY=         # Supabase Service Role Key
DATABASE_URL=                      # PostgreSQL接続文字列（Pooler: port 6543）
DIRECT_URL=                        # PostgreSQL直接接続（Session mode: port 5432, マイグレーション用）
GEMINI_API_KEY=                    # Google Gemini API Key
NEXT_PUBLIC_APP_URL=               # アプリURL（オプション）
```

## Prisma 7.x 注意事項

- `datasource.url` はschema.prismaに書かない → `prisma.config.ts` で設定
- `PrismaClient` コンストラクタは `adapter` または `accelerateUrl` が必須
- PostgreSQL: `@prisma/adapter-pg` + `pg` パッケージが必要
- importパス: `@/generated/prisma/client`（`@/generated/prisma` ではない）
- `prisma.config.ts` で `DIRECT_URL ?? DATABASE_URL` を使用（マイグレーション用）

## コマンド

```bash
npm run dev          # 開発サーバー起動
npm run build        # ビルド
npx prisma generate  # Prisma Client再生成
npx prisma db push   # スキーマをDBに反映（DIRECT_URL使用）
npx prisma studio    # DB GUIブラウザ
```
