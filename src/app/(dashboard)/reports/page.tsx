import Link from "next/link";
import { Trophy, TrendingUp, BarChart3 } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SKILL_LEVEL_LABELS } from "@/lib/questions";
import { ScoreChart } from "@/components/reports/score-chart";

export default async function ReportsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  let assessments: Array<{
    id: string;
    totalScore: number | null;
    skillLevel: string | null;
    completedAt: Date | null;
    createdAt: Date;
  }> = [];

  try {
    assessments = await prisma.assessment.findMany({
      where: { userId: user.id, status: "completed" },
      orderBy: { createdAt: "asc" },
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

  const chartData = assessments.map((a) => ({
    date: new Date(a.completedAt ?? a.createdAt).toLocaleDateString("ja-JP", {
      month: "short",
      day: "numeric",
    }),
    score: a.totalScore ?? 0,
  }));

  if (assessments.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">レポート</h1>
          <p className="text-muted-foreground">診断履歴とスコア推移を確認できます</p>
        </div>
        <Card>
          <CardContent className="py-12">
            <div className="flex flex-col items-center justify-center text-center gap-2">
              <div className="p-3 bg-slate-100 rounded-full mb-2">
                <BarChart3 className="h-8 w-8 text-slate-400" />
              </div>
              <p className="text-muted-foreground">
                まだ診断履歴がありません
              </p>
              <p className="text-sm text-muted-foreground">
                診断を受けると、ここに結果が表示されます
              </p>
              <Link
                href="/assessment/start"
                className="mt-4 inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors text-sm font-medium"
              >
                診断を開始する
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">レポート</h1>
        <p className="text-muted-foreground">診断履歴とスコア推移を確認できます</p>
      </div>

      {/* スコア推移チャート */}
      {chartData.length >= 2 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-indigo-600" />
              スコア推移
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScoreChart data={chartData} />
          </CardContent>
        </Card>
      )}

      {/* 診断履歴一覧 */}
      <div>
        <h2 className="text-2xl font-bold mb-4">診断履歴</h2>
        <div className="space-y-3">
          {[...assessments].reverse().map((assessment) => (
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
                          ).toLocaleDateString("ja-JP", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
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
      </div>
    </div>
  );
}
