export const APP_CONFIG = {
  assessment: {
    maxAnswerLength: 500,
    questionsPerAssessment: 5,
  },
  scoring: {
    expert: { min: 90, label: "エキスパート" },
    advanced: { min: 70, label: "上級" },
    intermediate: { min: 50, label: "中級" },
    beginner: { min: 0, label: "初級" },
  },
  ai: {
    model: "gemini-2.0-flash",
    maxOutputTokens: 1024,
    maxRetries: 3,
    retryBaseDelay: 1000,
    timeoutMs: 30000,
  },
  rateLimit: {
    perMinute: 1,
    perHour: 5,
  },
} as const;

export type AppConfig = typeof APP_CONFIG;
export type ScoringLevel = keyof typeof APP_CONFIG.scoring;
