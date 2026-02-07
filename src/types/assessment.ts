export interface EvaluationResult {
  score: number;
  feedback: string;
  strengths: string[];
  improvements: string[];
}

export interface ReviewResult extends EvaluationResult {
  questionTitle: string;
  category: string;
}

export interface AssessmentReview {
  questionIndex: number;
  questionTitle: string;
  category: string;
  userAnswer: string;
  score: number;
  feedback: string;
  strengths: string[];
  improvements: string[];
}

export interface AssessmentResult {
  assessmentId: string;
  totalScore: number;
  skillLevel: string;
  reviews: AssessmentReview[];
  completedAt: string;
}
