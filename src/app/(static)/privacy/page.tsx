import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "プライバシーポリシー | AI Skill Check",
};

export default function PrivacyPage() {
  return (
    <article className="prose prose-gray max-w-none">
      <h1 className="text-3xl font-bold mb-8">プライバシーポリシー</h1>
      <p className="text-sm text-muted-foreground mb-8">最終更新日: 2026年2月1日</p>

      <h2 className="text-xl font-semibold mt-8 mb-4">1. 収集する情報</h2>
      <p>本サービスでは、以下の情報を収集します。</p>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <strong>アカウント情報:</strong> メールアドレス、パスワード（ハッシュ化して保存）
        </li>
        <li>
          <strong>プロフィール情報:</strong> 表示名（任意）
        </li>
        <li>
          <strong>診断データ:</strong> 質問への回答内容、評価結果、スキルレベル
        </li>
        <li>
          <strong>利用情報:</strong> アクセス日時、利用頻度
        </li>
      </ul>

      <h2 className="text-xl font-semibold mt-8 mb-4">2. 情報の利用目的</h2>
      <p>収集した情報は、以下の目的で利用します。</p>
      <ul className="list-disc pl-6 space-y-2">
        <li>スキル診断サービスの提供および改善</li>
        <li>ユーザー認証およびアカウント管理</li>
        <li>診断履歴の表示とスキルの推移分析</li>
        <li>サービスの利用状況の分析</li>
        <li>サービスに関する重要なお知らせの送信</li>
      </ul>

      <h2 className="text-xl font-semibold mt-8 mb-4">3. 第三者への提供</h2>
      <p>
        ユーザーの個人情報は、以下の場合を除き第三者に提供しません。
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>ユーザーの同意がある場合</li>
        <li>法令に基づく開示請求があった場合</li>
        <li>
          サービス提供に必要な範囲で業務委託先に提供する場合（AI評価のためのAPI連携を含む）
        </li>
      </ul>
      <p className="mt-2">
        なお、診断の回答内容はAI評価のためにGoogle Gemini APIに送信されます。
        送信データにはユーザーを直接特定する情報は含まれません。
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-4">4. セキュリティ</h2>
      <p>
        ユーザーの情報を保護するために、以下のセキュリティ対策を実施しています。
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>通信の暗号化（HTTPS）</li>
        <li>パスワードのハッシュ化保存</li>
        <li>アクセス制御によるデータ保護</li>
        <li>定期的なセキュリティ確認</li>
      </ul>

      <h2 className="text-xl font-semibold mt-8 mb-4">5. Cookieの使用</h2>
      <p>
        本サービスでは、ユーザー認証およびセッション管理のためにCookieを使用しています。
        Cookieはブラウザの設定で無効化できますが、その場合サービスの一部機能が利用できなくなる場合があります。
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-4">6. データの保持期間</h2>
      <p>
        ユーザーのデータはアカウントが有効な間保持されます。
        アカウントを削除した場合、関連するデータは合理的な期間内に削除されます。
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-4">7. お問い合わせ</h2>
      <p>
        プライバシーに関するお問い合わせは、
        <Link href="/contact" className="text-indigo-600 hover:text-indigo-800 underline">
          お問い合わせページ
        </Link>
        からご連絡ください。
      </p>
    </article>
  );
}
