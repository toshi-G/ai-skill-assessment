import Link from "next/link";
import { Clock, HelpCircle, Brain, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function AssessmentStartPage() {
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <div className="space-y-8">
        {/* ヘッダー */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold">AIスキル診断</h1>
          <p className="text-muted-foreground text-lg">
            5つの質問に回答して、あなたのAIスキルレベルを診断しましょう
          </p>
        </div>

        {/* 概要カード */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5" />
              診断概要
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary mt-1" />
                <div>
                  <p className="font-medium">所要時間</p>
                  <p className="text-sm text-muted-foreground">約10分</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <HelpCircle className="h-5 w-5 text-primary mt-1" />
                <div>
                  <p className="font-medium">質問数</p>
                  <p className="text-sm text-muted-foreground">5問</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Badge variant="outline" className="mt-1">
                  初級〜上級
                </Badge>
                <div>
                  <p className="font-medium">難易度</p>
                  <p className="text-sm text-muted-foreground">幅広いレベル</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 注意事項カード */}
        <Card>
          <CardHeader>
            <CardTitle>注意事項</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>自由記述形式です。あなたの考えを詳しく記述してください</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>
                  AIが回答を多角的に評価します（正確性、深さ、実用性、明瞭性）
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>途中保存はできません。一度に全ての質問に回答してください</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* 開始ボタン */}
        <div className="flex justify-center">
          <Link href="/assessment/quiz">
            <Button size="lg" className="text-lg px-8 py-6">
              診断を開始する
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
