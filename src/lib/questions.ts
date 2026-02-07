export interface SeedQuestion {
  title: string;
  description: string;
  category: string;
  difficulty: number;
  orderIndex: number;
}

export const SEED_QUESTIONS: SeedQuestion[] = [
  {
    title: "プロンプトエンジニアリングの基礎",
    description:
      "効果的なAIプロンプトを作成するために重要な要素を3つ挙げ、それぞれについて具体例を交えて説明してください。",
    category: "prompt",
    difficulty: 1,
    orderIndex: 1,
  },
  {
    title: "AIモデルの特性理解",
    description:
      "大規模言語モデル（LLM）が「ハルシネーション」を起こす原因と、それを軽減するための実践的なアプローチを説明してください。",
    category: "fundamentals",
    difficulty: 2,
    orderIndex: 2,
  },
  {
    title: "RAG（検索拡張生成）の概念",
    description:
      "RAG（Retrieval-Augmented Generation）とは何か、どのような場面で有効か、具体的なユースケースを1つ挙げて説明してください。",
    category: "architecture",
    difficulty: 2,
    orderIndex: 3,
  },
  {
    title: "AI活用の倫理と限界",
    description:
      "AIをビジネスに導入する際に考慮すべき倫理的課題を2つ挙げ、それぞれに対する具体的な対策を提案してください。",
    category: "ethics",
    difficulty: 2,
    orderIndex: 4,
  },
  {
    title: "AI戦略の立案",
    description:
      "あなたがマーケティング部門の責任者だとします。チームの業務効率を20%向上させるためのAI活用戦略を、導入ステップとともに提案してください。",
    category: "strategy",
    difficulty: 3,
    orderIndex: 5,
  },
];

export const CATEGORY_LABELS: Record<string, string> = {
  prompt: "プロンプトエンジニアリング",
  fundamentals: "AI基礎知識",
  architecture: "AIアーキテクチャ",
  ethics: "AI倫理",
  strategy: "AI戦略",
};

export const SKILL_LEVEL_LABELS: Record<string, string> = {
  expert: "エキスパート",
  advanced: "上級",
  intermediate: "中級",
  beginner: "初級",
};
