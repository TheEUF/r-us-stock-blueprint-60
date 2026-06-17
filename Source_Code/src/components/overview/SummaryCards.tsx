import { Card } from '@/components/ui/card';
import { TrendingUp, DollarSign, PiggyBank } from 'lucide-react';
import { PortfolioSummary } from '@/types/investment';
import { formatAmount } from '@/lib/formatters';

interface SummaryCardsProps {
  summary: PortfolioSummary;
}

export const SummaryCards = ({ summary }: SummaryCardsProps) => {
  const currencySymbols: Record<string, string> = {
    USD: 'US$',
    TWD: 'NT$',
    HKD: 'HK$',
    CNY: '¥',
    JPY: '¥',
  };
  
  const formatCurrency = (value: number) => {
    const symbol = currencySymbols[summary.currency] || summary.currency + ' ';
    return `${symbol}${formatAmount(value, 0)}`;
  };

  const formatPercent = (value: number) => {
    const sign = value >= 0 ? '+' : '';
    return `${sign}${value.toFixed(2)}%`;
  };

  const isProfitable = summary.totalPnL >= 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-muted-foreground">總市值</span>
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
            <DollarSign className="h-5 w-5 text-primary" />
          </div>
        </div>
        <div className="space-y-1">
          <p className="text-3xl font-bold financial-number">{formatCurrency(summary.totalValue)}</p>
          <p className="text-xs text-muted-foreground">當前市場價值</p>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-muted-foreground">總成本</span>
          <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
            <PiggyBank className="h-5 w-5 text-foreground" />
          </div>
        </div>
        <div className="space-y-1">
          <p className="text-3xl font-bold financial-number">{formatCurrency(summary.totalCost)}</p>
          <p className="text-xs text-muted-foreground">投入本金總額</p>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-muted-foreground">總損益</span>
          <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
            isProfitable ? 'bg-profit/10' : 'bg-loss/10'
          }`}>
            <TrendingUp className={`h-5 w-5 ${isProfitable ? 'text-profit' : 'text-loss'}`} />
          </div>
        </div>
        <div className="space-y-1">
          <p className={`text-3xl font-bold financial-number ${
            isProfitable ? 'text-profit' : 'text-loss'
          }`}>
            {formatCurrency(summary.totalPnL)}
          </p>
          <p className={`text-xs font-medium ${
            isProfitable ? 'text-profit' : 'text-loss'
          }`}>
            {formatPercent(summary.totalPnLPercent)}
          </p>
        </div>
      </Card>
    </div>
  );
};
