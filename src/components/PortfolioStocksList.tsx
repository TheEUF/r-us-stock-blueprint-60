/**
 * 股票庫存列表組件
 * 顯示用戶持有的股票列表，包含總計卡片和批次明細
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNavigation } from '@/contexts/NavigationContext';
import { Trash2, Edit, ChevronDown, ChevronUp, Plus } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { usePortfolioStocks } from '@/hooks/usePortfolioStocks';
import { PurchaseDetailDialog } from './PurchaseDetailDialog';
import { getFmpLogoUrl } from '@/utils/logoUtils';
import { useColorMode } from '@/contexts/ColorModeContext';

// 顏色規則（與 PortfolioEnhanced 一致）
const colors = {
  primary: "#1A1A1A",
  secondary: "#666666",
  gain: "#E74C3C",    // 獲利紅
  loss: "#27AE60",    // 虧損綠
};

interface PortfolioStocksListProps {
  onEditStock?: (stock: { symbol: string; shares: number; costPrice: number }) => void;
  portfolioStocks: ReturnType<typeof usePortfolioStocks>;
}

export function PortfolioStocksList({ onEditStock, portfolioStocks }: PortfolioStocksListProps) {
  const navigate = useNavigate();
  const { savePageState } = useNavigation();
  const { getStockColor } = useColorMode();
  
  // 展開狀態管理
  const [expandedStocks, setExpandedStocks] = useState<Set<string>>(new Set());
  
  // 對話框狀態管理
  const [dialogOpen, setDialogOpen] = useState(false);
  const [currentStock, setCurrentStock] = useState<string>('');
  const [editingDetail, setEditingDetail] = useState<any>(null);
  
  // 使用從父組件傳遞的 portfolioStocks
  const {
    stocks,
    isLoading,
    totalMarketValue,
    totalCostValue,
    totalGain,
    totalGainPercent,
    removeStock,
    addDetail,
    updateDetail,
    removeDetail,
  } = portfolioStocks;
  
  console.log('[PortfolioStocksList] Rendering with', stocks.length, 'stocks');
  console.log('[PortfolioStocksList] Stock symbols:', stocks.map(s => s.symbol).join(', '));

  const formatCurrency = (amount: number | undefined) => {
    if (amount === undefined || amount === null || isNaN(amount)) return '--';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatPercent = (percent: number | undefined) => {
    if (percent === undefined || percent === null || isNaN(percent)) return '--';
    return `${percent >= 0 ? '+' : ''}${percent.toFixed(2)}%`;
  };

  const getGainColor = (gain: number) => {
    // 使用 ColorModeContext 的 getStockColor 函數來根據用戶的顏色設定返回正確的顏色
    return getStockColor(gain >= 0);
  };

  const handleStockClick = (symbol: string) => {
    // 保存當前頁籤狀態（stocks）
    savePageState('/portfolio', { activeSegment: 'stocks' });
    navigate(`/stock/${symbol}`);
  };

  const handleDeleteStock = (symbol: string, e: React.MouseEvent) => {
    console.log('[Delete] Button clicked for:', symbol);
    e.stopPropagation(); // 防止觸發 handleStockClick
    
    console.log('[Delete] Calling removeStock...');
    removeStock(symbol);
    console.log('[Delete] removeStock called');
  };

  const toggleExpand = (symbol: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedStocks(prev => {
      const newSet = new Set(prev);
      if (newSet.has(symbol)) {
        newSet.delete(symbol);
      } else {
        newSet.add(symbol);
      }
      return newSet;
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {/* 總計卡片骨架 */}
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="grid grid-cols-3 gap-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="text-center">
                  <Skeleton className="h-4 w-16 mx-auto mb-2" />
                  <Skeleton className="h-6 w-24 mx-auto" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 股票列表骨架 */}
        <div className="space-y-2">
          {[...Array(3)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-3">
                <div className="flex items-center gap-2">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="flex-1">
                    <Skeleton className="h-4 w-16 mb-1" />
                    <Skeleton className="h-3 w-32" />
                  </div>
                  <Skeleton className="h-8 w-16" />
                  <Skeleton className="h-8 w-16" />
                  <Skeleton className="h-8 w-16" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  const handleSaveDetail = (detail: any) => {
    if (editingDetail) {
      // 編輯模式
      updateDetail(currentStock, editingDetail.id, detail);
    } else {
      // 新增模式
      addDetail(currentStock, detail);
    }
  };

  return (
    <>
      <div className="space-y-4">
        {/* 股票總計卡片 */}
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="text-center">
                <div className="text-gray-600 mb-1">總現值</div>
                <div className="font-bold text-lg" style={{ color: colors.primary }}>
                  {formatCurrency(totalMarketValue)}
                </div>
              </div>
              <div className="text-center">
                <div className="text-gray-600 mb-1">總成本</div>
                <div className="font-bold text-lg" style={{ color: colors.primary }}>
                  {formatCurrency(totalCostValue)}
                </div>
              </div>
              <div className="text-center">
                <div className="text-gray-600 mb-1">總損益</div>
                <div className="font-bold text-lg" style={{ color: getGainColor(totalGain) }}>
                  {formatCurrency(totalGain)}
                </div>
                <div className="text-xs" style={{ color: getGainColor(totalGain) }}>
                  ({formatPercent(totalGainPercent)})
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 股票列表 */}
        {stocks.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <div className="text-gray-500">
                尚未新增任何股票，請點擊右上角「新增庫存」按鈕開始
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-2">
            {stocks.map((stock) => {
              const isExpanded = expandedStocks.has(stock.symbol);
              
              return (
                <Card
                  key={stock.symbol}
                  className="border border-[#EAEAEA] rounded-lg hover:shadow-md transition-shadow"
                >
                  <CardContent className="p-3">
                    {/* 主要股票資訊 */}
                    <div 
                      className="flex items-center gap-2"
                    >
                      {/* Logo */}
                      <div 
                        className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 overflow-hidden cursor-pointer hover:bg-gray-200 transition-colors"
                        onClick={() => handleStockClick(stock.symbol)}
                      >
                        <img
                          src={stock.logo}
                          alt={stock.symbol}
                          className="h-full w-full object-contain p-1"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            // 如果本地圖片載入失敗，嘗試使用 FMP API
                            if (!target.src.includes('financialmodelingprep.com')) {
                              target.src = getFmpLogoUrl(stock.symbol);
                            } else {
                              // 如果 FMP API 也失敗，顯示占位符
                              target.style.display = 'none';
                              const parent = target.parentElement;
                              if (parent) {
                                parent.innerHTML = `<span class="text-sm font-semibold text-primary">${stock.symbol.substring(0, 2)}</span>`;
                              }
                            }
                          }}
                        />
                      </div>

                      {/* 股票代號和名稱 */}
                      <div 
                        className="text-left flex-1 min-w-0 cursor-pointer hover:bg-gray-50 rounded px-1 -mx-1 transition-colors"
                        onClick={() => handleStockClick(stock.symbol)}
                      >
                        <div className="font-bold text-sm text-black truncate">
                          {stock.symbol}
                        </div>
                        <div className="text-xs text-gray-600 truncate">
                          {stock.name}
                        </div>
                      </div>

                      {/* 股數 */}
                      <div className="text-center w-16">
                        <div className="text-xs text-gray-600">股數</div>
                        <div className="text-sm font-bold text-black">
                          {stock.shares.toLocaleString()}
                        </div>
                      </div>

                      {/* 參考價（當前市價） */}
                      <div className="text-center w-20">
                        <div className="text-xs text-gray-600">參考價</div>
                        <div className="text-sm font-bold text-black">
                          ${stock.currentPrice?.toFixed(2) || '--'}
                        </div>
                      </div>

                      {/* 成本價 */}
                      <div className="text-center w-20">
                        <div className="text-xs text-gray-600">成本均</div>
                        <div className="text-sm font-bold text-black">
                          ${stock.costPrice?.toFixed(2) || '--'}
                        </div>
                      </div>

                      {/* 損益 */}
                      <div className="text-center w-24">
                        <div className="text-xs text-gray-600">損益</div>
                        <div className="text-sm font-bold" style={{ color: getGainColor(stock.gain) }}>
                          {stock.gain >= 0 ? '+' : ''}{formatCurrency(stock.gain)}
                        </div>
                        <div className="text-xs" style={{ color: getGainColor(stock.gain) }}>
                          ({formatPercent(stock.gainPercent)})
                        </div>
                      </div>

                      {/* 展開/收摘按鈕 */}
                      <div className="w-8 flex justify-center">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => toggleExpand(stock.symbol, e)}
                          className="h-6 w-6 text-gray-600 hover:text-blue-600"
                        >
                          {isExpanded ? (
                            <ChevronUp className="h-5 w-5" />
                          ) : (
                            <ChevronDown className="h-5 w-5" />
                          )}
                        </Button>
                      </div>
                    </div>

                    {/* 批次明細區域 */}
                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="text-sm font-bold text-gray-700">批次明細</h3>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              setCurrentStock(stock.symbol);
                              setEditingDetail(null);
                              setDialogOpen(true);
                            }}
                            className="h-7 text-xs"
                          >
                            <Plus className="h-3 w-3 mr-1" />
                            新增明細
                          </Button>
                        </div>

                        {/* 批次明細表格 */}
                        {stock.detailsWithGain && stock.detailsWithGain.length > 0 ? (
                          <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                              <thead>
                                <tr className="border-b border-gray-200">
                                  <th className="text-left py-2 px-2 text-gray-600 font-medium">買進日期</th>
                                  <th className="text-right py-2 px-2 text-gray-600 font-medium">數量</th>
                                  <th className="text-right py-2 px-2 text-gray-600 font-medium">成本</th>
                                  <th className="text-right py-2 px-2 text-gray-600 font-medium">手續費</th>
                                  <th className="text-right py-2 px-2 text-gray-600 font-medium">當前盈虧</th>
                                  <th className="text-center py-2 px-2 text-gray-600 font-medium">操作</th>
                                </tr>
                              </thead>
                              <tbody>
                                {stock.detailsWithGain.map((detail) => (
                                  <tr key={detail.id} className="border-b border-gray-100 hover:bg-gray-50">
                                    <td className="py-2 px-2 text-gray-700">{detail.date}</td>
                                    <td className="py-2 px-2 text-right text-gray-700">{detail.shares.toLocaleString()}</td>
                                    <td className="py-2 px-2 text-right text-gray-700">${detail.costPrice?.toFixed(2) || '--'}</td>
                                    <td className="py-2 px-2 text-right text-gray-700">${detail.fee?.toFixed(2) || '0.00'}</td>
                                    <td className="py-2 px-2 text-right font-medium" style={{ color: getGainColor(detail.currentGain) }}>
                                      {detail.currentGain >= 0 ? '+' : ''}{formatCurrency(detail.currentGain)}
                                      <div className="text-xs">
                                        ({formatPercent(detail.currentGainPercent)})
                                      </div>
                                    </td>
                                    <td className="py-2 px-2">
                                      <div className="flex items-center justify-center gap-1">
                                        <Button
                                          variant="ghost"
                                          size="icon"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setCurrentStock(stock.symbol);
                                            setEditingDetail(detail);
                                            setDialogOpen(true);
                                          }}
                                          className="h-6 w-6 text-gray-600 hover:text-blue-600"
                                        >
                                          <Edit className="h-3 w-3" />
                                        </Button>
                                        <Button
                                          variant="ghost"
                                          size="icon"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            if (confirm('確定要刪除此批次明細嗎？')) {
                                              removeDetail(stock.symbol, detail.id);
                                            }
                                          }}
                                          className="h-6 w-6 text-gray-600 hover:text-red-600"
                                        >
                                          <Trash2 className="h-3 w-3" />
                                        </Button>
                                      </div>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        ) : (
                          <div className="text-center py-4 text-gray-500 text-sm">
                            尚無批次明細，請點擊「新增明細」按鈕開始
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* 批次明細對話框 */}
      <PurchaseDetailDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        stockSymbol={currentStock}
        detail={editingDetail}
        onSave={handleSaveDetail}
      />
    </>
  );
}
