/**
 * 批次明細編輯對話框組件
 * 用於新增或編輯股票的買進明細
 */

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface PurchaseDetail {
  id: string;
  date: string;
  shares: number;
  costPrice: number;
  fee: number;
}

interface PurchaseDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  stockSymbol: string;
  detail?: PurchaseDetail; // 如果有提供，則為編輯模式
  onSave: (detail: Omit<PurchaseDetail, 'id'>) => void;
}

export function PurchaseDetailDialog({
  open,
  onOpenChange,
  stockSymbol,
  detail,
  onSave,
}: PurchaseDetailDialogProps) {
  const isEditMode = !!detail;
  
  // 表單狀態
  const [date, setDate] = useState('');
  const [shares, setShares] = useState('');
  const [costPrice, setCostPrice] = useState('');
  const [fee, setFee] = useState('0');

  // 當對話框打開或 detail 改變時，重置表單
  useEffect(() => {
    if (open) {
      if (detail) {
        // 編輯模式：填入現有資料
        setDate(detail.date);
        setShares(detail.shares.toString());
        setCostPrice(detail.costPrice.toString());
        setFee(detail.fee.toString());
      } else {
        // 新增模式：重置為空值
        setDate('');
        setShares('');
        setCostPrice('');
        setFee('0');
      }
    }
  }, [open, detail]);

  const handleSave = () => {
    // 驗證表單
    if (!date || !shares || !costPrice) {
      alert('請填寫所有必填欄位');
      return;
    }

    const sharesNum = parseFloat(shares);
    const costPriceNum = parseFloat(costPrice);
    const feeNum = parseFloat(fee);

    if (isNaN(sharesNum) || sharesNum <= 0) {
      alert('請輸入有效的股數');
      return;
    }

    if (isNaN(costPriceNum) || costPriceNum <= 0) {
      alert('請輸入有效的成本價');
      return;
    }

    if (isNaN(feeNum) || feeNum < 0) {
      alert('請輸入有效的手續費');
      return;
    }

    // 儲存資料
    onSave({
      date,
      shares: sharesNum,
      costPrice: costPriceNum,
      fee: feeNum,
    });

    // 關閉對話框
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {isEditMode ? '編輯批次明細' : '新增批次明細'} - {stockSymbol}
          </DialogTitle>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
          {/* 買進日期 */}
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="date" className="text-right">
              買進日期 <span className="text-red-500">*</span>
            </Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="col-span-3"
            />
          </div>

          {/* 數量 */}
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="shares" className="text-right">
              數量 <span className="text-red-500">*</span>
            </Label>
            <Input
              id="shares"
              type="number"
              min="0"
              step="1"
              value={shares}
              onChange={(e) => setShares(e.target.value)}
              placeholder="例如：100"
              className="col-span-3"
            />
          </div>

          {/* 成本價 */}
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="costPrice" className="text-right">
              成本價 <span className="text-red-500">*</span>
            </Label>
            <Input
              id="costPrice"
              type="number"
              min="0"
              step="0.01"
              value={costPrice}
              onChange={(e) => setCostPrice(e.target.value)}
              placeholder="例如：150.50"
              className="col-span-3"
            />
          </div>

          {/* 手續費 */}
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="fee" className="text-right">
              手續費
            </Label>
            <Input
              id="fee"
              type="number"
              min="0"
              step="0.01"
              value={fee}
              onChange={(e) => setFee(e.target.value)}
              placeholder="例如：5.00"
              className="col-span-3"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            取消
          </Button>
          <Button onClick={handleSave}>
            {isEditMode ? '更新' : '新增'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
