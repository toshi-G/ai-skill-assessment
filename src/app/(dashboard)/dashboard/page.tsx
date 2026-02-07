import Link from "next/link";
import { Brain, Shield, Network, Scale, Target, ArrowRight } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const categories = [
  {
    id: "prompt",
    name: "プロンプトエンジニアリング",
    icon: Brain,
    color: "indigo",
    label: "中級",
  },
  {
    id: "basics",
    name: "AI基礎知識",
    icon: Target,
    color: "purple",
    label: "初級",
  },
  {
    id: "architecture",
    name: "AIアーキテクチャ",
    icon: Network,
    color: "pink",
    label: "上級",
  },
  {
    id: "ethics",
    name: "AI倫理",
    icon: Scale,
    color: "blue",
    label: "中級",
  },
  {
    id: "strategy",
    name: "AI戦略",
    icon: Shield,
    color: "violet",
    label: "上級",
  },
];

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="space-y-8">
      {/* ユーザー名表示 */}
      <div>
        <h1 className="text-3xl font-bold mb-2">
          こんにちは、{user?.email}さん
        </h1>
        <p className="text-muted-foreground">
          ダッシュボードへようこそ。AIスキル診断を始めましょう。
        </p>
      </div>

      {/* 推奨アクション */}
      <Card className="border-indigo-200 bg-indigo-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-indigo-600" />
            推奨アクション
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="font-semibold mb-1">
                最初のAIスキル診断を受けてみましょう
              </h3>
              <p className="text-sm text-muted-foreground">
                5つの質問に答えて、あなたのAIスキルレベルを可視化します
              </p>
            </div>
            <Link href="/assessment/start">
              <Button className="bg-indigo-600 hover:bg-indigo-700">
                診断を開始する
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* カテゴリセクション */}
      <div>
        <h2 className="text-2xl font-bold mb-4">カテゴリ</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Card key={category.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <div className={`p-2 bg-${category.color}-100 rounded-lg`}>
                      <Icon className={`h-6 w-6 text-${category.color}-600`} />
                    </div>
                    <Badge variant="outline">{category.label}</Badge>
                  </div>
                  <CardTitle className="text-lg">{category.name}</CardTitle>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </div>

      {/* 最近の履歴 */}
      <div>
        <h2 className="text-2xl font-bold mb-4">最近の履歴</h2>
        <Card>
          <CardContent className="py-12">
            <div className="flex flex-col items-center justify-center text-center gap-2">
              <div className="p-3 bg-slate-100 rounded-full mb-2">
                <Brain className="h-8 w-8 text-slate-400" />
              </div>
              <p className="text-muted-foreground">
                まだ診断履歴がありません
              </p>
              <p className="text-sm text-muted-foreground">
                最初の診断を受けて、スキルレベルを確認しましょう
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
