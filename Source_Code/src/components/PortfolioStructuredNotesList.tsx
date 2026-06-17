import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChevronDown, ChevronUp, Edit, Trash2 } from 'lucide-react';
import type { StructuredNote } from '@/hooks/usePortfolioStructuredNotes';
import { useColorMode } from '@/contexts/ColorModeContext';

interface PortfolioStructuredNotesListProps {
  structuredNotes: StructuredNote[];
  onEdit: (note: StructuredNote) => void;
  onDelete: (id: string) => void;
}

export default function PortfolioStructuredNotesList({
  structuredNotes,
  onEdit,
  onDelete,
}: PortfolioStructuredNotesListProps) {
  const { getStockColorClass } = useColorMode();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatPercent = (value: number) => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
  };

  if (structuredNotes.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p className="text-lg mb-2">尚無結構債資料</p>
        <p className="text-sm">點擊「新增庫存」按鈕開始</p>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {structuredNotes.map((note) => {
        const profitLoss = note.currentValue - note.cost;
        const profitLossPercent = (profitLoss / note.cost) * 100;
        const isExpanded = expandedId === note.id;

        return (
          <Card key={note.id} className="overflow-hidden">
            <CardContent className="p-6">
              {/* 標題行 */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-semibold">{note.name}</h3>
                  <Badge variant="secondary" className="text-xs">{note.barrierType}</Badge>
                </div>
                <div className="flex items-center gap-4 text-right">
                  <div>
                    <div className="text-xs text-muted-foreground">現值</div>
                    <div className="text-lg font-bold">{formatCurrency(note.currentValue)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">損益</div>
                    <div className={`text-lg font-bold ${getStockColorClass(profitLoss >= 0)}`}>
                      {formatCurrency(profitLoss)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Coupon</div>
                    <div className="text-lg font-bold">{note.coupon}%</div>
                  </div>
                  <div className={`text-sm font-medium ${getStockColorClass(profitLoss >= 0)}`}>
                    ({formatPercent(profitLossPercent)})
                  </div>
                </div>
              </div>

              {/* 掛鉤標的 */}
              <div className="flex flex-wrap gap-2 mb-3">
                {note.underlyings.map((underlying, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {underlying}
                  </Badge>
                ))}
              </div>

              {/* Strike/KO/KI 和其他資訊 */}
              <div className="flex items-center justify-between text-sm mb-4">
                <div className="text-muted-foreground">
                  Strike/KO/KI: <span className="font-medium text-foreground">{note.strikeLevel}/{note.koLevel}/{note.kiLevel}</span>
                </div>
                <div className="flex gap-6">
                  <div>
                    <span className="text-muted-foreground">Worst-of 價</span>
                    <span className="font-medium ml-2">{note.worstOfPrice}%</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">距 KI / KO</span>
                    <span className="font-medium ml-2">
                      {note.distanceToKI.toFixed(1)}% / {note.distanceToKO.toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>

              {/* 展開的詳細資訊 */}
              {isExpanded && (
                <div className="border-t pt-4 mt-4 space-y-3">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-muted-foreground">Notional</div>
                      <div className="font-medium">{formatCurrency(note.notional)}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">成本</div>
                      <div className="font-medium">{formatCurrency(note.cost)}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">發行日</div>
                      <div className="font-medium">{note.issueDate}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">到期日</div>
                      <div className="font-medium">{note.maturity}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Call 設計</div>
                      <div className="font-medium">{note.callFeature}</div>
                    </div>
                  </div>

                  {note.couponHistory && note.couponHistory.length > 0 && (
                    <div>
                      <div className="text-sm text-muted-foreground mb-2">配息記錄</div>
                      <div className="space-y-1">
                        {note.couponHistory.map((record, index) => (
                          <div key={index} className="flex justify-between text-sm">
                            <span>{record.date}</span>
                            <span className="font-medium">{formatCurrency(record.amount)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 操作按鈕 */}
              <div className="flex justify-end gap-2 mt-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleExpand(note.id)}
                >
                  {isExpanded ? (
                    <>
                      <ChevronUp className="h-4 w-4 mr-1" />
                      收合
                    </>
                  ) : (
                    <>
                      <ChevronDown className="h-4 w-4 mr-1" />
                      展開
                    </>
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(note)}
                >
                  <Edit className="h-4 w-4 mr-1" />
                  編輯
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDelete(note.id)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4 mr-1" />
                  刪除
                </Button>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
