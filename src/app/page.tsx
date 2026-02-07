import Link from "next/link";
import { Brain, BarChart3, Zap, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header user={null} />

      {/* ヒーローセクション */}
      <section className="bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              あなたのAIスキルレベルを3分で可視化
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              AIの基礎知識からプロンプトエンジニアリングまで、5つの質問で客観的に評価
            </p>
            <Link href="/login">
              <Button
                size="lg"
                className="bg-indigo-600 hover:bg-indigo-700 text-lg px-8 py-6"
              >
                無料で診断する
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 特徴セクション */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              AI Skill Check の特徴
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center gap-4">
                    <div className="p-3 bg-indigo-100 rounded-full">
                      <Brain className="h-8 w-8 text-indigo-600" />
                    </div>
                    <h3 className="text-xl font-bold">正確なAI評価</h3>
                    <p className="text-muted-foreground">
                      最先端のAIがあなたの回答を多角的に分析
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center gap-4">
                    <div className="p-3 bg-purple-100 rounded-full">
                      <BarChart3 className="h-8 w-8 text-purple-600" />
                    </div>
                    <h3 className="text-xl font-bold">成長を可視化</h3>
                    <p className="text-muted-foreground">
                      レーダーチャートとスコアで強み・弱みが一目瞭然
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center gap-4">
                    <div className="p-3 bg-pink-100 rounded-full">
                      <Zap className="h-8 w-8 text-pink-600" />
                    </div>
                    <h3 className="text-xl font-bold">即座にフィードバック</h3>
                    <p className="text-muted-foreground">
                      回答直後にパーソナライズされた改善提案を提供
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* 利用ステップセクション */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              簡単3ステップで始められます
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center gap-4">
                <div className="w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                  1
                </div>
                <h3 className="text-xl font-bold">アカウント作成</h3>
                <p className="text-muted-foreground">
                  メールアドレスで簡単に登録
                </p>
              </div>

              <div className="flex flex-col items-center text-center gap-4">
                <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                  2
                </div>
                <h3 className="text-xl font-bold">5つの質問に回答</h3>
                <p className="text-muted-foreground">
                  AIスキルに関する質問に答える
                </p>
              </div>

              <div className="flex flex-col items-center text-center gap-4">
                <div className="w-16 h-16 bg-pink-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                  3
                </div>
                <h3 className="text-xl font-bold">AIレビューを確認</h3>
                <p className="text-muted-foreground">
                  詳細なフィードバックとスコアを確認
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* フッターCTA */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              今すぐAIスキルを診断しましょう
            </h2>
            <p className="text-xl mb-8 text-indigo-100">
              無料で始めて、あなたのAI活用力を客観的に把握しましょう
            </p>
            <Link href="/login">
              <Button
                size="lg"
                variant="secondary"
                className="text-lg px-8 py-6"
              >
                今すぐ無料で始める
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
