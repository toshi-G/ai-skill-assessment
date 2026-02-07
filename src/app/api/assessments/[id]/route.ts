import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "認証が必要です" },
        { status: 401 }
      );
    }

    const { id } = await params;

    const assessment = await prisma.assessment.findUnique({
      where: { id },
      include: {
        answers: {
          include: {
            question: true,
            review: true,
          },
          orderBy: {
            question: {
              orderIndex: "asc",
            },
          },
        },
      },
    });

    if (!assessment) {
      return NextResponse.json(
        { error: "アセスメントが見つかりません" },
        { status: 404 }
      );
    }

    if (assessment.userId !== user.id) {
      return NextResponse.json(
        { error: "アクセス権限がありません" },
        { status: 403 }
      );
    }

    const result = {
      assessmentId: assessment.id,
      totalScore: assessment.totalScore ?? 0,
      skillLevel: assessment.skillLevel ?? "beginner",
      completedAt: assessment.completedAt?.toISOString() ?? assessment.createdAt.toISOString(),
      reviews: assessment.answers.map(
        (
          answer: {
            question: { title: string; category: string };
            userAnswer: string;
            review: {
              score: number;
              feedback: string;
              strengths: string[];
              improvements: string[];
            } | null;
          },
          index: number
        ) => ({
          questionIndex: index,
          questionTitle: answer.question.title,
          category: answer.question.category,
          userAnswer: answer.userAnswer,
          score: answer.review?.score ?? 0,
          feedback: answer.review?.feedback ?? "",
          strengths: answer.review?.strengths ?? [],
          improvements: answer.review?.improvements ?? [],
        })
      ),
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error("Assessment detail error:", error);
    return NextResponse.json(
      { error: "結果の取得に失敗しました" },
      { status: 500 }
    );
  }
}
