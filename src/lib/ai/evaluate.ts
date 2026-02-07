import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export interface EvaluationResult {
  score: number;
  feedback: string;
  strengths: string[];
  improvements: string[];
}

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

  const result = await model.generateContent(
    `質問: ${question}\n\nユーザーの回答: ${userAnswer}`
  );

  const text = result.response.text();
  return JSON.parse(text) as EvaluationResult;
}

export function calculateSkillLevel(totalScore: number): string {
  if (totalScore >= 90) return "expert";
  if (totalScore >= 70) return "advanced";
  if (totalScore >= 50) return "intermediate";
  return "beginner";
}

export const SKILL_LEVEL_LABELS: Record<string, string> = {
  expert: "エキスパート",
  advanced: "上級",
  intermediate: "中級",
  beginner: "初級",
};
