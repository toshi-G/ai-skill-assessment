"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ArrowUpCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CATEGORY_LABELS } from "@/lib/questions";

interface ReviewCardProps {
  questionTitle: string;
  category: string;
  score: number;
  feedback: string;
  strengths: string[];
  improvements: string[];
  index: number;
}

export function ReviewCard({
  questionTitle,
  category,
  score,
  feedback,
  strengths,
  improvements,
  index,
}: ReviewCardProps) {
  const categoryLabel = CATEGORY_LABELS[category as keyof typeof CATEGORY_LABELS] || category;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <CardTitle className="text-lg flex-1">{questionTitle}</CardTitle>
            <Badge variant="outline">{categoryLabel}</Badge>
          </div>
          <div className="space-y-2 mt-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">スコア</span>
              <span className="font-semibold">{score}点</span>
            </div>
            <Progress value={score} className="h-2" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Strengths */}
          {strengths.length > 0 && (
            <div>
              <h4 className="font-semibold text-sm mb-2 text-emerald-700">強み</h4>
              <ul className="space-y-2">
                {strengths.map((strength, i) => (
                  <li key={i} className="flex gap-2 text-sm">
                    <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Improvements */}
          {improvements.length > 0 && (
            <div>
              <h4 className="font-semibold text-sm mb-2 text-blue-700">改善点</h4>
              <ul className="space-y-2">
                {improvements.map((improvement, i) => (
                  <li key={i} className="flex gap-2 text-sm">
                    <ArrowUpCircle className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <span>{improvement}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Feedback */}
          {feedback && (
            <div>
              <h4 className="font-semibold text-sm mb-2">AIフィードバック</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feedback}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
