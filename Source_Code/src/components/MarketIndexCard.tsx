import { Card, CardContent } from "@/components/ui/card";
import { MarketIndexChart } from "./MiniChart";
import { useColorMode } from "@/contexts/ColorModeContext";

interface MarketIndexCardProps {
  name: string;
  symbol: string;
  price: string;
  change: number;
  changePercent: number;
  chartData?: number[]; // API數據接口
}

export function MarketIndexCard({ name, symbol, price, change, changePercent, chartData }: MarketIndexCardProps) {
  const { getStockColorClass, getStockColor, colorMode } = useColorMode();
  const isPositive = change >= 0;
  const colorClass = getStockColorClass(isPositive);
  const chartColor = getStockColor(isPositive);
  
  // TODO: 這裡可以接入API獲取實時走勢數據
  // const apiChartData = useMarketIndexChartData(symbol);
  // const displayChartData = chartData || apiChartData;
  
  return (
    <Card className="mobile-card h-[110px] md:h-[120px] w-full">
      <CardContent className="p-1 md:p-1.5 h-full flex flex-col">
        {/* Top row: Index name (left) and change amount (right) */}
        <div className="flex items-start justify-between mb-1">
          <h3 className="text-sm md:text-base font-medium leading-tight">{name}</h3>
          <div className={`text-xs font-medium flex items-center ${colorClass}`}>
            <span className="mr-0.5">{isPositive ? '▲' : '▼'}</span>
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
            ({isPositive ? '+' : ''}{changePercent.toFixed(2)}%)
          </div>
          
          {/* 走勢圖區域 - 預留API數據接口 */}
          <div className="w-[50px] md:w-[60px] h-[25px] md:h-[30px] flex-shrink-0">
            <MarketIndexChart 
              key={`${symbol}-${colorMode}`}
              data={chartData} 
              isPositive={isPositive}
              color={chartColor}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}