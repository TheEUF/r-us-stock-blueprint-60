import { TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface PortfolioSummaryCardProps {
  totalCost: number;
  totalValue: number;
  totalGain: number;
  totalGainPct: number;
}

export function PortfolioSummaryCard({ 
  totalCost, 
  totalValue, 
  totalGain, 
  totalGainPct 
}: PortfolioSummaryCardProps) {
  const isProfit = totalGain >= 0;
  
  // Calculate circular progress for visualization
  const progressValue = Math.min(Math.abs(totalGainPct), 100);
  const circumference = 2 * Math.PI * 45; // radius = 45
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (progressValue / 100) * circumference;

  return (
    <Card className="bg-white border shadow-sm rounded-lg mb-6">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          {/* Left side: Circular chart (40% width) */}
          <div className="w-2/5 flex flex-col items-center justify-center">
            <div className="relative w-[60px] h-[60px]">
              <svg className="transform -rotate-90 w-[60px] h-[60px]" viewBox="0 0 100 100">
                {/* Background circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#E0E0E0"
                  strokeWidth="8"
                  fill="transparent"
                />
                {/* Progress circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke={isProfit ? "#27AE60" : "#E74C3C"}
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  style={{
                    transition: 'stroke-dashoffset 0.5s ease-in-out',
                  }}
                />
              </svg>
              {/* Center text */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className={`text-xs font-bold ${
                    isProfit ? 'text-[#27AE60]' : 'text-[#E74C3C]'
                  }`}>
                    {isProfit ? '+' : ''}{totalGainPct.toFixed(2)}%
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right side: Summary stats */}
          <div className="flex-1 ml-6 space-y-3">
            <div>
              <div className="text-xs text-[#666666] mb-1">參考總成本</div>
              <div className="text-sm text-black font-medium">
                ${totalCost.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </div>
            </div>
            
            <div>
              <div className="text-xs text-[#666666] mb-1">參考總市值</div>
              <div className="text-sm text-black font-medium">
                ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </div>
            </div>
            
            <div>
              <div className="text-xs text-[#666666] mb-1">總損益</div>
              <div className={`text-sm font-medium flex items-center ${
                isProfit ? 'text-[#27AE60]' : 'text-[#E74C3C]'
              }`}>
                {isProfit ? (
                  <TrendingUp className="h-4 w-4 mr-1" />
                ) : (
                  <TrendingDown className="h-4 w-4 mr-1" />
                )}
                ${Math.abs(totalGain).toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </div>
            </div>
            
            <div className="text-xs text-[#666666] pt-2">
              幣別：美元
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}