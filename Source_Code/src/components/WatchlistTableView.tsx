import { Card, CardContent } from "@/components/ui/card";
import { StockListItem } from "./StockListItem";
import { stockData } from "@/data/mockData";

export function WatchlistTableView() {
  // 使用 hot 股票數據
  const stocks = stockData.hot.slice(0, 10);
  
  return (
    <Card>
      <CardContent className="p-0">
        <div className="space-y-0">
          {stocks.map((stock, index) => (
            <StockListItem
              key={stock.symbol}
              symbol={stock.symbol}
              name={stock.name}
              price={stock.price}
              change={stock.change}
              changePercent={stock.changePercent}
              turnover={stock.turnover}
              logo={stock.logo}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}