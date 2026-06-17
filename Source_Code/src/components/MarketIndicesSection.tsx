/**
 * MarketIndicesSection 元件
 * 顯示市場指數區塊，整合真實 API 數據
 */

import { RealtimeMarketIndexCard } from "./RealtimeMarketIndexCard";
import { useMarketIndices } from "@/hooks/useMarketIndices";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

/**
 * Skeleton Loading 元件
 */
function MarketIndexSkeleton() {
  return (
    <div className="h-[110px] md:h-[120px] w-full">
      <Skeleton className="h-full w-full" />
    </div>
  );
}

/**
 * 錯誤訊息元件
 */
function MarketIndexError({ onRetry }: { onRetry: () => void }) {
  return (
    <Alert variant="destructive">
      <AlertCircle className="h-4 w-4" />
      <AlertDescription className="flex items-center justify-between">
        <span>無法載入市場指數數據</span>
        <button
          onClick={onRetry}
          className="text-sm underline hover:no-underline"
        >
          重試
        </button>
      </AlertDescription>
    </Alert>
  );
}

/**
 * 市場指數區塊元件
 */
export function MarketIndicesSection() {
  const { data: indices, isLoading, error, refetch } = useMarketIndices();

  // Loading 狀態
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {[1, 2, 3, 4].map((i) => (
          <MarketIndexSkeleton key={i} />
        ))}
      </div>
    );
  }

  // Error 狀態
  if (error) {
    return <MarketIndexError onRetry={() => refetch()} />;
  }

  // 無數據
  if (!indices || indices.length === 0) {
    return (
      <Alert>
        <AlertDescription>暫無市場指數數據</AlertDescription>
      </Alert>
    );
  }

  // 正常顯示
  return (
    <>
      {indices.map((index) => (
        <RealtimeMarketIndexCard key={index.symbol} {...index} />
      ))}
    </>
  );
}

