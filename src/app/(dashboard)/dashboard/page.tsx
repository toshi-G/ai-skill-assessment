import Link from "next/link";
import { Brain, Shield, Network, Scale, Target, ArrowRight, Trophy } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SKILL_LEVEL_LABELS } from "@/lib/questions";

const CATEGORY_COLOR_MAP: Record<string, { bg: string; text: string }> = {
  indigo: { bg: "bg-indigo-100", text: "text-indigo-600" },
  purple: { bg: "bg-purple-100", text: "text-purple-600" },
  pink: { bg: "bg-pink-100", text: "text-pink-600" },
  blue: { bg: "bg-blue-100", text: "text-blue-600" },
  violet: { bg: "bg-violet-100", text: "text-violet-600" },
};

const categories = [
  {
    id: "prompt",
    name: "プロンプトエンジニアリング",
    icon: Brain,
    color: "indigo",
  },
  {
    id: "basics",
    name: "AI基礎知識",
    icon: Target,
    color: "purple",
  },
  {
    id: "architecture",
    name: "AIアーキテクチャ",
    icon: Network,
    color: "pink",
  },
  {
    id: "ethics",
    name: "AI倫理",
    icon: Scale,
    color: "blue",
  },
  {
    id: "strategy",
    name: "AI戦略",
    icon: Shield,
    color: "violet",
  },
];

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 最新5件の履歴を取得
  let recentAssessments: Array<{
    id: string;
    totalScore: number | null;
    skillLevel: string | null;
    completedAt: Date | null;
    createdAt: Date;
  }> = [];

  if (user) {
    try {
      recentAssessments = await prisma.assessment.findMany({
        where: { userId: user.id, status: "completed" },
        orderBy: { createdAt: "desc" },
        take: 5,
        select: {
          id: true,
          totalScore: true,
          skillLevel: true,
          completedAt: true,
          createdAt: true,
        },
      });
    } catch (error) {
      console.error("Failed to fetch assessments:", error);
    }
  }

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
                {recentAssessments.length > 0
                  ? "新しいAIスキル診断を受けてみましょう"
                  : "最初のAIスキル診断を受けてみましょう"}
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
            const colors = CATEGORY_COLOR_MAP[category.color];
            return (
              <Card
                key={category.id}
                className="hover:shadow-md transition-shadow"
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <div className={`p-2 rounded-lg ${colors.bg}`}>
                      <Icon className={`h-6 w-6 ${colors.text}`} />
                    </div>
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
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">最近の履歴</h2>
          {recentAssessments.length > 0 && (
            <Link href="/reports">
              <Button variant="ghost" size="sm">
                すべて見る
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          )}
        </div>
        {recentAssessments.length > 0 ? (
          <div className="space-y-3">
            {recentAssessments.map((assessment) => (
              <Link
                key={assessment.id}
                href={`/assessment/result/${assessment.id}`}
              >
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="py-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-indigo-100 rounded-full">
                          <Trophy className="h-5 w-5 text-indigo-600" />
                        </div>
                        <div>
                          <p className="font-medium">
                            スコア: {assessment.totalScore}点
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(
                              assessment.completedAt ?? assessment.createdAt
                            ).toLocaleDateString("ja-JP")}
                          </p>
                        </div>
                      </div>
                      <Badge variant="outline">
                        {assessment.skillLevel
                          ? SKILL_LEVEL_LABELS[
                              assessment.skillLevel as keyof typeof SKILL_LEVEL_LABELS
                            ] ?? assessment.skillLevel
                          : "未判定"}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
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
        )}
      </div>
    </div>
  );
}
