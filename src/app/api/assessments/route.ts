import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { SEED_QUESTIONS } from "@/lib/questions";
import {
  evaluateAnswer,
  calculateSkillLevel,
} from "@/lib/ai/evaluate";
import type { ReviewResult } from "@/types/assessment";

const AnswersSchema = z.object({
  answers: z.record(z.string(), z.string().min(1).max(500)),
});

export async function POST(request: NextRequest) {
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

    const body = await request.json();
    const validation = AnswersSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: "リクエストが不正です" },
        { status: 400 }
      );
    }

    const { answers } = validation.data;

    if (Object.keys(answers).length !== SEED_QUESTIONS.length) {
      return NextResponse.json(
        { error: "すべての質問に回答してください" },
        { status: 400 }
      );
    }

    for (let i = 0; i < SEED_QUESTIONS.length; i++) {
      const answer = answers[i.toString()];
      if (!answer || answer.trim().length === 0) {
        return NextResponse.json(
          { error: `質問${i + 1}の回答が入力されていません` },
          { status: 400 }
        );
      }
    }

    // AI評価を並列実行
    const evaluationPromises = SEED_QUESTIONS.map(async (question, index) => {
      const userAnswer = answers[index.toString()];
      const questionText = `${question.title}\n${question.description}`;

      try {
        const result = await evaluateAnswer(questionText, userAnswer);
        return {
          ...result,
          questionTitle: question.title,
          category: question.category,
        } as ReviewResult;
      } catch (error) {
        console.error(`Evaluation error for question ${index}:`, error);
        return {
          score: 50,
          feedback: "評価中にエラーが発生しました。",
          strengths: ["回答を提出いただきありがとうございます"],
          improvements: ["もう一度お試しください"],
          questionTitle: question.title,
          category: question.category,
        } as ReviewResult;
      }
    });

    const reviews = await Promise.all(evaluationPromises);

    const totalScore = Math.round(
      reviews.reduce((sum, review) => sum + review.score, 0) / reviews.length
    );
    const skillLevel = calculateSkillLevel(totalScore);

    // 結果データを構築（DB保存成否に関わらず使用）
    const resultData = {
      totalScore,
      skillLevel,
      completedAt: new Date().toISOString(),
      reviews: reviews.map((review, index) => ({
        questionIndex: index,
        questionTitle: review.questionTitle,
        category: review.category,
        userAnswer: answers[index.toString()],
        score: review.score,
        feedback: review.feedback,
        strengths: review.strengths,
        improvements: review.improvements,
      })),
    };

    // Prismaトランザクションで一括保存を試みる
    let assessmentId: string;
    let persisted = true;

    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const assessment = await prisma.$transaction(async (tx: any) => {
        const newAssessment = await tx.assessment.create({
          data: {
            userId: user.id,
            status: "completed",
            totalScore,
            skillLevel,
            completedAt: new Date(),
          },
        });

        for (let i = 0; i < SEED_QUESTIONS.length; i++) {
          const question = SEED_QUESTIONS[i];
          const review = reviews[i];
          const userAnswer = answers[i.toString()];

          const dbQuestion = await tx.question.upsert({
            where: {
              category_orderIndex: {
                category: question.category,
                orderIndex: question.orderIndex,
              },
            },
            create: {
              title: question.title,
              description: question.description,
              category: question.category,
              difficulty: question.difficulty,
              orderIndex: question.orderIndex,
            },
            update: {},
          });

          const answer = await tx.answer.create({
            data: {
              assessmentId: newAssessment.id,
              questionId: dbQuestion.id,
              userAnswer,
            },
          });

          await tx.review.create({
            data: {
              answerId: answer.id,
              aiModel: "gemini-2.0-flash",
              score: review.score,
              feedback: review.feedback,
              strengths: review.strengths,
              improvements: review.improvements,
              rawResponse: review as unknown as Record<string, unknown>,
            },
          });
        }

        return newAssessment;
      });

      assessmentId = assessment.id;
    } catch (dbError) {
      console.error("DB save failed, returning results without persistence:", dbError);
      assessmentId = crypto.randomUUID();
      persisted = false;
    }

    return NextResponse.json({
      assessmentId,
      persisted,
      // DB保存できなかった場合、結果データをインラインで返す
      ...(!persisted && { result: { assessmentId, ...resultData } }),
    });
  } catch (error) {
    console.error("Assessment creation error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "アセスメントの作成に失敗しました",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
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

    const assessments = await prisma.assessment.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 20,
      select: {
        id: true,
        totalScore: true,
        skillLevel: true,
        completedAt: true,
        createdAt: true,
      },
    });

    return NextResponse.json({ assessments });
  } catch (error) {
    console.error("Assessment list error:", error);
    return NextResponse.json(
      { assessments: [] },
    );
  }
}
