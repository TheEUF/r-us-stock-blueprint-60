import { Progress } from "@/components/ui/progress";

interface PortfolioCircularSummaryProps {
  totalCost: number;
  totalValue: number;
  totalGain: number;
  totalGainPct: number;
}

export function PortfolioCircularSummary({
  totalCost,
  totalValue,
  totalGain,
  totalGainPct
}: PortfolioCircularSummaryProps) {
  const isProfit = totalGain >= 0;
  const progressValue = Math.abs(totalGainPct);

  return (
    <div className="bg-white border border-gray-200 p-4 rounded-lg mx-4 mb-4">
      <div className="flex items-center gap-6">
        {/* Circular Progress */}
        <div className="relative w-24 h-24">
          <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 80 80">
            {/* Background circle */}
            <circle
              cx="40"
              cy="40"
              r="32"
              stroke="#E5E5E5"
              strokeWidth="8"
              fill="none"
            />
            {/* Progress circle */}
            <circle
              cx="40"
              cy="40"
              r="32"
              stroke={isProfit ? "#00BFFF" : "#FF6B6B"}
              strokeWidth="8"
              fill="none"
              strokeDasharray={`${(progressValue / 100) * 201.06} 201.06`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={`text-lg font-bold ${isProfit ? 'text-[#00BFFF]' : 'text-[#FF6B6B]'}`}>
              {isProfit ? '+' : ''}{totalGainPct.toFixed(2)}%
            </span>
          </div>
        </div>

        {/* Portfolio Stats */}
        <div className="flex-1 space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-600 text-sm">參考總成本:</span>
            <span className="text-gray-900 font-medium">{totalCost.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 text-sm">參考總市值:</span>
            <span className="text-gray-900 font-medium">{totalValue.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 text-sm">參考總損益:</span>
            <span className={`text-sm font-medium ${isProfit ? 'text-[#00BFFF]' : 'text-[#FF6B6B]'}`}>
              {isProfit ? '+' : ''}{Math.abs(totalGain).toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}