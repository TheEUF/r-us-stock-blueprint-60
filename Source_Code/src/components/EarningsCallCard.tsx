import { EarningsCall } from "@/types/earningsCall";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown } from "lucide-react";

interface EarningsCallCardProps {
  call: EarningsCall;
  isSelected: boolean;
  onClick: () => void;
}

export function EarningsCallCard({ call, isSelected, onClick }: EarningsCallCardProps) {
  const isPositive = call.priceChange >= 0;

  return (
    <Card
      className={`cursor-pointer transition-all hover:shadow-md ${
        isSelected ? "ring-2 ring-primary" : ""
      }`}
      onClick={onClick}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg font-bold">{call.symbol}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">{call.companyName}</p>
          </div>
          <div className="text-right">
            <div className="text-lg font-semibold">${call.stockPrice.toFixed(2)}</div>
            <div className={`text-sm flex items-center justify-end gap-1 ${isPositive ? "text-green-600" : "text-red-600"}`}>
              {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              {isPositive ? "+" : ""}{call.priceChange.toFixed(2)} ({isPositive ? "+" : ""}{call.priceChangePercent.toFixed(2)}%)
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Badge variant="outline">{call.quarter} {call.year}</Badge>
            <span>{call.date}</span>
          </div>
          <p className="text-sm line-clamp-2">{call.summary.oneLine}</p>
        </div>
      </CardContent>
    </Card>
  );
}
