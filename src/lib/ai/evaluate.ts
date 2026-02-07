import { GoogleGenerativeAI } from "@google/generative-ai";
import { z } from "zod";
import { env } from "@/lib/env";
import { SKILL_LEVEL_LABELS } from "@/lib/questions";
import type { EvaluationResult } from "@/types/assessment";

export type { EvaluationResult };
export { SKILL_LEVEL_LABELS };

const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);

const EvaluationResultSchema = z.object({
  score: z.number().int().min(0).max(100),
  feedback: z.string().min(1),
  strengths: z.array(z.string()),
  improvements: z.array(z.string()),
});

const SYSTEM_INSTRUCTION = `あなたはAIスキルを評価する専門家です。ユーザーの回答を以下の基準で評価してください。

評価基準:
- 正確性: 技術的な正確さ（0-25点）
- 深さ: 理解の深さと詳細度（0-25点）
- 実用性: 実務での適用可能性（0-25点）
- 明瞭性: 説明の分かりやすさ（0-25点）

必ず以下のJSON形式のみで出力してください。JSON以外のテキストは含めないでください。
{
  "score": 0から100の整数,
  "feedback": "総合フィードバック（200文字程度）",
  "strengths": ["強み1", "強み2"],
  "improvements": ["改善点1", "改善点2"]
}`;

const MAX_RETRIES = 3;
const RETRY_BASE_DELAY = 1000;
const TIMEOUT_MS = 30000;

async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function evaluateAnswer(
  question: string,
  userAnswer: string
): Promise<EvaluationResult> {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
    systemInstruction: SYSTEM_INSTRUCTION,
    generationConfig: {
      responseMimeType: "application/json",
      maxOutputTokens: 1024,
    },
  });

  let lastError: Error | null = null;

  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

      const result = await model.generateContent({
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `質問: ${question}\n\nユーザーの回答: ${userAnswer}`,
              },
            ],
          },
        ],
      });

      clearTimeout(timeoutId);

      const text = result.response.text();
      const parsed = JSON.parse(text);
      const validated = EvaluationResultSchema.parse(parsed);

      return validated;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      console.error(
        `Evaluation attempt ${attempt + 1}/${MAX_RETRIES} failed:`,
        lastError.message
      );

      if (attempt < MAX_RETRIES - 1) {
        const delay = RETRY_BASE_DELAY * Math.pow(2, attempt);
        await sleep(delay);
      }
    }
  }

  throw new Error(
    `AI評価に${MAX_RETRIES}回失敗しました: ${lastError?.message}`
  );
}

export function calculateSkillLevel(totalScore: number): string {
  if (totalScore >= 90) return "expert";
  if (totalScore >= 70) return "advanced";
  if (totalScore >= 50) return "intermediate";
  return "beginner";
}
