import holdings from '../data/holdings';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface Props {
  institutionId: string;
}

interface Stock {
  symbol: string;
  name: string;
  holding: number;
  change: number;
  logo: string;
}

export default function InstitutionHoldings({ institutionId }: Props) {
  const data: Stock[] = holdings[institutionId] || [];

  return (
    <div className="bg-white border rounded-xl p-4 mt-4 w-full overflow-hidden min-w-0">
      <h3 className="font-bold text-lg mb-3">📊 持股清單</h3>
      {data.length === 0 ? (
        <p className="text-gray-400 text-sm">此人物暫無持股資訊</p>
      ) : (
        <div className="space-y-2">
          {data.map((stock) => (
            <div 
              key={stock.symbol} 
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-100"
            >
              {/* Logo */}
              <div className="flex-shrink-0 w-10 h-10 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                <img
                  src={stock.logo}
                  alt={stock.symbol}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.parentElement!.innerHTML = `<span class="text-xs font-bold text-gray-500">${stock.symbol.slice(0, 2)}</span>`;
                  }}
                />
              </div>

              {/* 股票信息 */}
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm text-gray-900 truncate">
                  {stock.name}
                </div>
                <div className="text-xs text-gray-500">{stock.symbol}</div>
              </div>

              {/* 持股比例 */}
              <div className="text-right">
                <div className="font-bold text-sm text-gray-900">
                  {stock.holding}%
                </div>
                {/* 持股增減 */}
                <div className={`flex items-center justify-end gap-0.5 text-xs font-medium ${
                  stock.change > 0 
                    ? 'text-red-600' 
                    : stock.change < 0 
                    ? 'text-green-600' 
                    : 'text-gray-400'
                }`}>
                  {stock.change > 0 ? (
                    <>
                      <TrendingUp className="w-3 h-3" />
                      <span>+{stock.change}%</span>
                    </>
                  ) : stock.change < 0 ? (
                    <>
                      <TrendingDown className="w-3 h-3" />
                      <span>{stock.change}%</span>
                    </>
                  ) : (
                    <>
                      <Minus className="w-3 h-3" />
                      <span>0%</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
