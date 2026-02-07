import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { SEED_QUESTIONS } from "@/lib/questions";
import {
  evaluateAnswer,
  calculateSkillLevel,
  type EvaluationResult,
} from "@/lib/ai/evaluate";

const AnswersSchema = z.object({
  answers: z.record(z.string(), z.string().min(1).max(500)),
});

interface ReviewResult extends EvaluationResult {
  questionTitle: string;
  category: string;
}

export async function POST(request: NextRequest) {
  try {
    // 認証チェック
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

    // リクエストボディの解析
    const body = await request.json();
    const validation = AnswersSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: "リクエストが不正です" },
        { status: 400 }
      );
    }

    const { answers } = validation.data;

    // すべての質問に回答しているかチェック
    if (Object.keys(answers).length !== SEED_QUESTIONS.length) {
      return NextResponse.json(
        { error: "すべての質問に回答してください" },
        { status: 400 }
      );
    }

    // 各回答のバリデーション
    for (let i = 0; i < SEED_QUESTIONS.length; i++) {
      const answer = answers[i.toString()];
      if (!answer || answer.trim().length === 0) {
        return NextResponse.json(
          { error: `質問${i + 1}の回答が入力されていません` },
          { status: 400 }
        );
      }
      if (answer.length > 500) {
        return NextResponse.json(
          { error: `質問${i + 1}の回答が500文字を超えています` },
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
        // エラー時はデフォルト値を返す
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

    // スコアの集計
    const totalScore = Math.round(
      reviews.reduce((sum, review) => sum + review.score, 0) / reviews.length
    );

    // スキルレベルの判定
    const skillLevel = calculateSkillLevel(totalScore);

    // アセスメントIDの生成
    const assessmentId = crypto.randomUUID();

    // 結果データの作成
    const resultData = {
      assessmentId,
      totalScore,
      skillLevel,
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
      completedAt: new Date().toISOString(),
    };

    // 結果をBase64エンコード
    const resultsEncoded = Buffer.from(JSON.stringify(resultData)).toString(
      "base64"
    );

    return NextResponse.json({
      assessmentId,
      results: resultsEncoded,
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
