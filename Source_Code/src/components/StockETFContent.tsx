import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Loader2, AlertCircle } from "lucide-react";
import { useETFHolders } from '../hooks/useETFHolders';

interface StockETFContentProps {
  symbol?: string;
}

/**
 * 格式化數字為千分位
 */
const formatNumber = (num: number | undefined): string => {
  if (num === undefined || num === null) return '-';
  return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

/**
 * 格式化百分比
 */
const formatPercentage = (num: number | undefined): string => {
  if (num === undefined || num === null) return '-';
  const sign = num > 0 ? '+' : '';
  return `${sign}${num.toFixed(2)}%`;
};

/**
 * 格式化持有佔比
 */
const formatWeight = (num: number | undefined): string => {
  if (num === undefined || num === null) return '-';
  return `${num.toFixed(1)}%`;
};

export const StockETFContent: React.FC<StockETFContentProps> = ({ symbol = "AAPL" }) => {
  const { data: etfHolders, isLoading, error } = useETFHolders(symbol, 20);

  // 載入中狀態
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-2" />
        <p className="text-sm text-gray-500">載入 ETF 持股資料中...</p>
      </div>
    );
  }

  // 錯誤狀態
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <AlertCircle className="h-8 w-8 text-red-600 mb-2" />
        <p className="text-sm text-gray-500">載入 ETF 持股資料時發生錯誤</p>
        <p className="text-xs text-gray-400 mt-1">{error.message}</p>
      </div>
    );
  }

  // 無資料狀態
  if (!etfHolders || etfHolders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <AlertCircle className="h-8 w-8 text-gray-400 mb-2" />
        <p className="text-sm text-gray-500">暫無 ETF 持股資料</p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">持有 {symbol} 的 ETF 清單</h3>
        <p className="text-sm text-gray-500 mt-1">
          以下 ETF 在其投資組合中持有 {symbol} 股票
        </p>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="whitespace-nowrap">ETF 代號與名稱</TableHead>
                <TableHead className="text-right whitespace-nowrap">ETF 股價</TableHead>
                <TableHead className="text-right whitespace-nowrap">漲跌幅 (%)</TableHead>
                <TableHead className="text-right whitespace-nowrap">持有佔比 (%)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {etfHolders.map((etf) => {
                const isUp = (etf.etfChangesPercentage ?? 0) >= 0;
                const hasQuote = etf.etfPrice !== undefined;
                
                return (
                  <TableRow key={etf.etfSymbol} className="cursor-pointer hover:bg-gray-50">
                    <TableCell className="min-w-[200px]">
                      <div>
                        <div className="font-semibold text-blue-600">{etf.etfSymbol}</div>
                        {etf.etfName && (
                          <div className="text-sm text-gray-500 whitespace-nowrap">
                            {etf.etfName}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-right whitespace-nowrap">
                      {hasQuote ? (
                        <div className="font-medium text-gray-900">
                          ${formatNumber(etf.etfPrice)}
                        </div>
                      ) : (
                        <div className="text-sm text-gray-400">-</div>
                      )}
                    </TableCell>
                    <TableCell className="text-right whitespace-nowrap">
                      {hasQuote && etf.etfChangesPercentage !== undefined ? (
                        <>
                          <div className={`font-medium ${isUp ? "text-red-600" : "text-green-600"}`}>
                            {formatPercentage(etf.etfChangesPercentage)}
                          </div>
                          {etf.etfChange !== undefined && (
                            <div className="text-sm text-gray-500">
                              ({etf.etfChange > 0 ? '+' : ''}{formatNumber(etf.etfChange)})
                            </div>
                          )}
                        </>
                      ) : (
                        <div className="text-sm text-gray-400">-</div>
                      )}
                    </TableCell>
                    <TableCell className="text-right whitespace-nowrap">
                      <span className="inline-block px-2 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-700">
                        {formatWeight(etf.weightPercentage)}
                      </span>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default StockETFContent;

