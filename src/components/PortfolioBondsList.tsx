import React, { useState } from 'react';
import { Pencil, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BondWithGain } from '@/hooks/usePortfolioBonds';
import { useColorMode } from '@/contexts/ColorModeContext';

// 顏色規則
const colors = {
  gain: "#E74C3C",         // 獲利紅
  loss: "#27AE60",         // 虧損綠
};

interface PortfolioBondsListProps {
  bonds: BondWithGain[];
  onEdit: (bond: BondWithGain) => void;
  onDelete: (id: string) => void;
}

export function PortfolioBondsList({ bonds, onEdit, onDelete }: PortfolioBondsListProps) {
  const { getStockColor } = useColorMode();
  const [expandedBonds, setExpandedBonds] = useState<Set<string>>(new Set());

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedBonds);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedBonds(newExpanded);
  };

  const formatCurrency = (amount: number | undefined) => {
    if (amount === undefined || amount === null || isNaN(amount)) {
      return '--';
    }
    return `$${amount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
  };

  const formatPercent = (percent: number | undefined) => {
    if (percent === undefined || percent === null || isNaN(percent)) {
      return '--';
    }
    return `${percent >= 0 ? '+' : ''}${percent.toFixed(2)}%`;
  };

  const getGainColor = (gain: number) => {
    // 使用 ColorModeContext 的 getStockColor 函數來根據用戶的顏色設定返回正確的顏色
    return getStockColor(gain >= 0);
  };

  const getRatingColor = (rating: string) => {
    if (rating.startsWith('AAA')) return 'bg-green-500';
    if (rating.startsWith('AA')) return 'bg-green-400';
    if (rating.startsWith('A')) return 'bg-yellow-400';
    if (rating.startsWith('BBB')) return 'bg-orange-400';
    return 'bg-red-400';
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('確定要刪除這個債券嗎？')) {
      onDelete(id);
    }
  };

  if (bonds.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p>尚無債券資料</p>
        <p className="text-sm mt-2">點擊「新增庫存」按鈕開始</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {bonds.map((bond) => {
        const isExpanded = expandedBonds.has(bond.id);
        
        return (
          <div
            key={bond.id}
            className="bg-white rounded-lg border border-gray-200 overflow-hidden"
          >
            {/* 主資料列 */}
            <div className="p-4">
              <div className="flex items-center justify-between">
                {/* 左側：發行者和評級 */}
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-base text-black">{bond.issuer}</span>
                      <Badge className={`${getRatingColor(bond.rating)} text-white text-xs px-2 py-0.5`}>
                        {bond.rating}
                      </Badge>
                    </div>
                    <div className="text-xs text-gray-600 mt-1">
                      ISIN Code: {bond.isinCode}
                    </div>
                  </div>
                </div>

                {/* 右側：數據 */}
                <div className="flex items-center gap-6">
                  {/* 現值 */}
                  <div className="text-right">
                    <div className="text-xs text-gray-600">現值</div>
                    <div className="font-semibold text-sm">{formatCurrency(bond.marketValue)}</div>
                  </div>

                  {/* 損益 */}
                  <div className="text-right">
                    <div className="text-xs text-gray-600">損益</div>
                    <div 
                      className="font-semibold text-sm"
                      style={{ color: getGainColor(bond.gain) }}
                    >
                      {formatCurrency(bond.gain)}
                    </div>
                  </div>

                  {/* 票息 */}
                  <div className="text-right">
                    <div className="text-xs text-gray-600">票息</div>
                    <div className="font-semibold text-sm">{bond.couponRate?.toFixed(2)}%</div>
                  </div>

                  {/* 損益率 */}
                  <div className="text-right min-w-[80px]">
                    <div className="text-xs text-gray-600">損益率</div>
                    <div 
                      className="font-semibold text-sm"
                      style={{ color: getGainColor(bond.gain) }}
                    >
                      {formatPercent(bond.gainPercent)}
                    </div>
                  </div>

                  {/* 操作按鈕 */}
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEdit(bond);
                      }}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={(e) => handleDelete(bond.id, e)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => toggleExpanded(bond.id)}
                    >
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* 展開的詳細資訊 */}
            {isExpanded && (
              <div className="border-t border-gray-200 bg-gray-50 p-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-gray-600 mb-1">發行者</div>
                    <div className="font-semibold">{bond.issuer}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 mb-1">信用評級</div>
                    <div className="font-semibold">{bond.rating}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 mb-1">ISIN Code</div>
                    <div className="font-semibold">{bond.isinCode}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 mb-1">票息</div>
                    <div className="font-semibold">{bond.couponRate?.toFixed(2)}%</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 mb-1">現值</div>
                    <div className="font-semibold">{formatCurrency(bond.marketValue)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 mb-1">成本</div>
                    <div className="font-semibold">{formatCurrency(bond.cost)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 mb-1">損益</div>
                    <div 
                      className="font-semibold"
                      style={{ color: getGainColor(bond.gain) }}
                    >
                      {formatCurrency(bond.gain)} ({formatPercent(bond.gainPercent)})
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
