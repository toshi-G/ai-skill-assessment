import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function AssessmentQuizLoading() {
  return (
    <div className="container mx-auto max-w-4xl py-8 px-4">
      <div className="space-y-6">
        {/* プログレスバー Skeleton */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-12" />
          </div>
          <Skeleton className="h-2 w-full" />
        </div>

        {/* 質問カード Skeleton */}
        <Card>
          <CardHeader>
            <div className="space-y-3">
              {/* カテゴリバッジ */}
              <div className="flex items-center gap-2">
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-6 w-20" />
              </div>
              {/* タイトル */}
              <Skeleton className="h-8 w-3/4" />
              {/* 説明文 */}
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* テキストエリア */}
            <div className="space-y-2">
              <Skeleton className="h-[200px] w-full" />
              {/* 文字カウント */}
              <div className="flex justify-between">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-16" />
              </div>
            </div>

            {/* ナビゲーションボタン */}
            <div className="flex justify-between pt-4">
              <Skeleton className="h-10 w-32" />
              <Skeleton className="h-10 w-32" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
