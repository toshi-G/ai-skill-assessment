"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Send } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { SEED_QUESTIONS, CATEGORY_LABELS } from "@/lib/questions";
import { toast } from "sonner";

export default function AssessmentQuizPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentQuestion = SEED_QUESTIONS[currentStep];
  const currentAnswer = answers[currentStep] || "";
  const progress = ((currentStep + 1) / SEED_QUESTIONS.length) * 100;
  const isLastQuestion = currentStep === SEED_QUESTIONS.length - 1;

  const handleAnswerChange = (value: string) => {
    if (value.length <= 500) {
      setAnswers((prev) => ({ ...prev, [currentStep]: value }));
    }
  };

  const handleNext = () => {
    if (!currentAnswer.trim()) {
      toast.error("回答を入力してください");
      return;
    }

    if (isLastQuestion) {
      handleSubmit();
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = async () => {
    // すべての質問に回答しているかチェック
    const allAnswered = SEED_QUESTIONS.every((_, index) => {
      const answer = answers[index];
      return answer && answer.trim().length > 0;
    });

    if (!allAnswered) {
      toast.error("すべての質問に回答してください");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/assessments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ answers }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "評価に失敗しました");
      }

      const data = await response.json();

      // DB保存できなかった場合、結果をsessionStorageに退避
      if (!data.persisted && data.result) {
        sessionStorage.setItem(
          `assessment_result_${data.assessmentId}`,
          JSON.stringify(data.result)
        );
      }

      // 結果ページへ遷移
      router.push(`/assessment/result/${data.assessmentId}`);
    } catch (error) {
      console.error("Assessment submission error:", error);
      toast.error(
        error instanceof Error ? error.message : "回答の送信に失敗しました"
      );
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto max-w-4xl py-8 px-4">
      <div className="space-y-6">
        {/* プログレスバー */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">
              質問 {currentStep + 1} / {SEED_QUESTIONS.length}
            </span>
            <span className="text-muted-foreground">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* 質問カード */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
              <CardHeader>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">
                      {CATEGORY_LABELS[currentQuestion.category]}
                    </Badge>
                    <Badge variant="outline">
                      難易度 {currentQuestion.difficulty}
                    </Badge>
                  </div>
                  <CardTitle className="text-2xl">
                    {currentQuestion.title}
                  </CardTitle>
                  <p className="text-muted-foreground">
                    {currentQuestion.description}
                  </p>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Textarea
                    value={currentAnswer}
                    onChange={(e) => handleAnswerChange(e.target.value)}
                    placeholder="ここに回答を入力してください..."
                    className="min-h-[200px] resize-none"
                    disabled={isSubmitting}
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>最大500文字</span>
                    <span
                      className={
                        currentAnswer.length > 450 ? "text-orange-500" : ""
                      }
                    >
                      {currentAnswer.length} / 500
                    </span>
                  </div>
                </div>

                {/* ナビゲーションボタン */}
                <div className="flex justify-between pt-4">
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentStep === 0 || isSubmitting}
                  >
                    <ChevronLeft className="mr-2 h-4 w-4" />
                    前の質問
                  </Button>

                  {isLastQuestion ? (
                    <Button
                      onClick={handleNext}
                      disabled={isSubmitting || !currentAnswer.trim()}
                      className="min-w-[140px]"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="mr-2">送信中...</span>
                          <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                        </>
                      ) : (
                        <>
                          回答を送信
                          <Send className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  ) : (
                    <Button
                      onClick={handleNext}
                      disabled={isSubmitting || !currentAnswer.trim()}
                    >
                      次の質問
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
