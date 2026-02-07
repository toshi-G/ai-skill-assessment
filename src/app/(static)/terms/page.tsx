import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "利用規約 | AI Skill Check",
};

export default function TermsPage() {
  return (
    <article className="prose prose-gray max-w-none">
      <h1 className="text-3xl font-bold mb-8">利用規約</h1>
      <p className="text-sm text-muted-foreground mb-8">最終更新日: 2026年2月1日</p>

      <h2 className="text-xl font-semibold mt-8 mb-4">1. サービス概要</h2>
      <p>
        AI Skill Check（以下「本サービス」）は、AIに関するスキルを診断・評価するためのWebサービスです。
        ユーザーはAI関連の質問に回答し、AIによる自動評価を通じて自身のスキルレベルを把握することができます。
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-4">2. 利用条件</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>本サービスの利用にはアカウント登録が必要です。</li>
        <li>登録時には正確な情報を提供してください。</li>
        <li>アカウントの管理責任はユーザー自身にあります。</li>
        <li>本サービスは個人の学習・自己評価を目的として提供されています。</li>
      </ul>

      <h2 className="text-xl font-semibold mt-8 mb-4">3. 禁止事項</h2>
      <p>以下の行為を禁止します。</p>
      <ul className="list-disc pl-6 space-y-2">
        <li>不正アクセスまたはサービスへの過度な負荷をかける行為</li>
        <li>自動化ツールを使用した大量のリクエスト送信</li>
        <li>他のユーザーのアカウントを無断で使用する行為</li>
        <li>評価結果を公的な資格や認定として不正に利用する行為</li>
        <li>本サービスのコンテンツを無断で複製・再配布する行為</li>
        <li>法令または公序良俗に反する行為</li>
      </ul>

      <h2 className="text-xl font-semibold mt-8 mb-4">4. 免責事項</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          本サービスの評価結果はAIによる自動生成であり、絶対的な正確性を保証するものではありません。
        </li>
        <li>
          評価結果は参考情報としてご利用ください。公的な資格や能力の証明としては使用できません。
        </li>
        <li>
          本サービスの利用に起因する損害について、当社は一切の責任を負いません。
        </li>
        <li>
          サービスの内容は予告なく変更・中断・終了する場合があります。
        </li>
      </ul>

      <h2 className="text-xl font-semibold mt-8 mb-4">5. プライバシー</h2>
      <p>
        ユーザーの個人情報の取扱いについては、
        <Link href="/privacy" className="text-indigo-600 hover:text-indigo-800 underline">
          プライバシーポリシー
        </Link>
        をご確認ください。
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-4">6. 規約の変更</h2>
      <p>
        本規約は必要に応じて変更される場合があります。
        重要な変更がある場合は、本サービス上で通知します。
        変更後も本サービスを利用された場合、変更後の規約に同意したものとみなします。
      </p>
    </article>
  );
}
