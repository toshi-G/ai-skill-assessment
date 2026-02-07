"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ScoreCircle } from "@/components/assessment/score-circle";
import { SkillBadge } from "@/components/assessment/skill-badge";
import { ReviewCard } from "@/components/assessment/review-card";
import { SKILL_LEVEL_LABELS, CATEGORY_LABELS } from "@/lib/questions";
import type { AssessmentResult } from "@/types/assessment";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";

export default function AssessmentResultPage() {
  const router = useRouter();
  const params = useParams();
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [animatedScore, setAnimatedScore] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchResult = async () => {
      // まずAPI経由でDB取得を試みる
      try {
        const response = await fetch(`/api/assessments/${params.id}`);
        if (response.ok) {
          const data = await response.json();
          setResult(data);
          return;
        }
      } catch (err) {
        console.error("API fetch failed, trying sessionStorage:", err);
      }

      // フォールバック: sessionStorageから取得
      try {
        const stored = sessionStorage.getItem(
          `assessment_result_${params.id}`
        );
        if (stored) {
          setResult(JSON.parse(stored));
          return;
        }
      } catch (err) {
        console.error("sessionStorage fallback failed:", err);
      }

      setError("結果の取得に失敗しました。ダッシュボードからやり直してください。");
    };

    if (params.id) {
      fetchResult();
    }
  }, [params.id]);

  // Score count-up animation
  useEffect(() => {
    if (!result) return;

    const targetScore = result.totalScore;
    const duration = 1000;
    const startTime = Date.now();

    const animate = () => {
      const currentTime = Date.now();
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      setAnimatedScore(Math.round(targetScore * progress));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [result]);

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <p className="text-destructive">{error}</p>
          <Button onClick={() => router.push("/dashboard")}>
            ダッシュボードに戻る
          </Button>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">読み込み中...</p>
        </div>
      </div>
    );
  }

  // Calculate category scores for radar chart
  const categoryScores = result.reviews.reduce(
    (acc, review) => {
      if (!acc[review.category]) {
        acc[review.category] = { total: 0, count: 0 };
      }
      acc[review.category].total += review.score;
      acc[review.category].count += 1;
      return acc;
    },
    {} as Record<string, { total: number; count: number }>
  );

  const radarData = Object.entries(categoryScores).map(([category, data]) => ({
    category:
      CATEGORY_LABELS[category as keyof typeof CATEGORY_LABELS] || category,
    score: Math.round(data.total / data.count),
  }));

  const getLevelColor = (level: string): string => {
    switch (level) {
      case "expert":
        return "text-purple-600";
      case "advanced":
        return "text-indigo-600";
      case "intermediate":
        return "text-emerald-600";
      case "beginner":
        return "text-amber-600";
      default:
        return "text-gray-600";
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-2">アセスメント結果</h1>
        <p className="text-muted-foreground">あなたのAIスキルを分析しました</p>
      </div>

      {/* Overall Score Section */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 mb-12">
        <div className="flex flex-col items-center gap-6">
          <ScoreCircle score={animatedScore} size={240} strokeWidth={16} />
          <div className="text-center space-y-3">
            <div>
              <p className="text-sm text-muted-foreground mb-2">
                スキルレベル
              </p>
              <SkillBadge level={result.skillLevel} />
            </div>
            <h2
              className={`text-3xl font-bold ${getLevelColor(result.skillLevel)}`}
            >
              {
                SKILL_LEVEL_LABELS[
                  result.skillLevel as keyof typeof SKILL_LEVEL_LABELS
                ]
              }
            </h2>
          </div>
        </div>
      </div>

      {/* Radar Chart Section */}
      <div className="bg-white rounded-2xl border p-8 mb-12">
        <h2 className="text-2xl font-bold mb-6 text-center">
          カテゴリ別スコア
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <RadarChart data={radarData}>
            <PolarGrid />
            <PolarAngleAxis dataKey="category" />
            <Radar
              name="スコア"
              dataKey="score"
              stroke="#6366f1"
              fill="#6366f1"
              fillOpacity={0.3}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Detailed Reviews Section */}
      <div className="space-y-6 mb-12">
        <h2 className="text-2xl font-bold text-center mb-8">詳細レビュー</h2>
        {result.reviews.map((review, index) => (
          <ReviewCard
            key={index}
            questionTitle={review.questionTitle}
            category={review.category}
            score={review.score}
            feedback={review.feedback}
            strengths={review.strengths}
            improvements={review.improvements}
            index={index}
          />
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button
          size="lg"
          onClick={() => router.push("/assessment/start")}
          className="w-full sm:w-auto"
        >
          もう一度挑戦する
        </Button>
        <Button
          size="lg"
          variant="outline"
          onClick={() => router.push("/dashboard")}
          className="w-full sm:w-auto"
        >
          ダッシュボードに戻る
        </Button>
      </div>
    </div>
  );
}
