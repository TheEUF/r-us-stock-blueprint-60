import { Card, CardContent } from "@/components/ui/card";
import { MiniLineChart } from "./MiniLineChart";
import { useColorMode } from "@/contexts/ColorModeContext";

interface RealtimeMarketIndexCardProps {
  name: string;
  symbol: string;
  price: string;
  change: number;
  changePercent: number;
  chartData?: number[];
}

export function RealtimeMarketIndexCard({ 
  name, 
  symbol, 
  price, 
  change, 
  changePercent, 
  chartData 
}: RealtimeMarketIndexCardProps) {
  const { getStockColorClass, colorMode } = useColorMode();
  const isPositive = change >= 0;
  const colorClass = getStockColorClass(isPositive);
  
  return (
    <Card className="mobile-card h-[110px] md:h-[120px] w-full relative">
      <CardContent className="p-1 md:p-1.5 h-full flex flex-col">
        {/* Top row: Index name (left) and change amount (right) */}
        <div className="flex items-start justify-between mb-1">
          <h3 className="text-sm md:text-base font-medium leading-tight">{name}</h3>
          <div className={`text-xs font-medium flex items-center ${colorClass}`}>
            <span className="mr-0.5">{change >= 0 ? '▲' : '▼'}</span>
            <span>{Math.abs(change).toFixed(2)}</span>
          </div>
        </div>
        
        {/* Middle row: Current price (18-20px, bold, red/green) */}
        <div className={`text-sm md:text-base font-bold ${colorClass} leading-tight`}>
          {price}
        </div>
        
        {/* Bottom row: Change percentage (left) and mini chart (right bottom) */}
        <div className="flex items-end justify-between">
          <div className={`text-xs ${colorClass}`}>
            ({change >= 0 ? '+' : ''}{changePercent.toFixed(2)}%)
          </div>
          
          {/* 走勢圖 */}
          {chartData && chartData.length > 0 && (
            <div className="flex-shrink-0">
              <MiniLineChart 
                key={`${symbol}-${colorMode}`}
                data={chartData} 
                isPositive={isPositive}
                width={80}
                height={30}
              />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

