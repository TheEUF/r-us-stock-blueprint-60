/**
 * 新增/編輯股票對話框組件
 * 用於輸入股票代碼、股數、成本價
 */

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface AddStockDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (symbol: string, shares: number, costPrice: number, date: string, fee: number) => void;
  editingStock?: {
    symbol: string;
    shares: number;
    costPrice: number;
  } | null;
}

export function AddStockDialog({ open, onOpenChange, onAdd, editingStock }: AddStockDialogProps) {
  const [symbol, setSymbol] = useState('');
  const [shares, setShares] = useState('');
  const [costPrice, setCostPrice] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]); // 預設為今天
  const [fee, setFee] = useState('0'); // 預設手續費為 0
  const [error, setError] = useState('');

  const isEditMode = !!editingStock;

  // 當編輯股票時，填充表單
  useEffect(() => {
    if (editingStock) {
      setSymbol(editingStock.symbol);
      setShares(editingStock.shares.toString());
      setCostPrice(editingStock.costPrice.toString());
    } else {
      setSymbol('');
      setShares('');
      setCostPrice('');
      setDate(new Date().toISOString().split('T')[0]);
      setFee('0');
    }
    setError('');
  }, [editingStock, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // 驗證輸入
    if (!symbol.trim()) {
      setError('請輸入股票代碼');
      return;
    }

    const sharesNum = parseInt(shares);
    if (isNaN(sharesNum) || sharesNum <= 0) {
      setError('請輸入有效的股數（大於 0）');
      return;
    }

    const costPriceNum = parseFloat(costPrice);
    if (isNaN(costPriceNum) || costPriceNum <= 0) {
      setError('請輸入有效的成本價（大於 0）');
      return;
    }

    const feeNum = parseFloat(fee);
    if (isNaN(feeNum) || feeNum < 0) {
      setError('請輸入有效的手續費（大於或等於 0）');
      return;
    }

    // 新增或更新股票
    onAdd(symbol.trim().toUpperCase(), sharesNum, costPriceNum, date, feeNum);

    // 清空表單
    setSymbol('');
    setShares('');
    setCostPrice('');
    setDate(new Date().toISOString().split('T')[0]);
    setFee('0');
    setError('');

    // 關閉對話框
    onOpenChange(false);
  };

  const handleCancel = () => {
    setSymbol('');
    setShares('');
    setCostPrice('');
    setDate(new Date().toISOString().split('T')[0]);
    setFee('0');
    setError('');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{isEditMode ? '編輯股票' : '新增股票'}</DialogTitle>
          <DialogDescription>
            {isEditMode 
              ? '修改股數和成本價' 
              : '輸入股票代碼、股數和成本價來新增持倉'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            {/* 股票代碼 */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="symbol" className="text-right">
                股票代碼
              </Label>
              <Input
                id="symbol"
                value={symbol}
                onChange={(e) => setSymbol(e.target.value.toUpperCase())}
                placeholder="例如：AAPL"
                className="col-span-3"
                autoFocus={!isEditMode}
                disabled={isEditMode}
              />
            </div>

            {/* 股數 */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="shares" className="text-right">
                股數
              </Label>
              <Input
                id="shares"
                type="number"
                value={shares}
                onChange={(e) => setShares(e.target.value)}
                placeholder="例如：100"
                className="col-span-3"
                min="1"
                step="1"
                autoFocus={isEditMode}
              />
            </div>

            {/* 成本價 */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="costPrice" className="text-right">
                成本價
              </Label>
              <Input
                id="costPrice"
                type="number"
                value={costPrice}
                onChange={(e) => setCostPrice(e.target.value)}
                placeholder="例如：150.00"
                className="col-span-3"
                min="0.01"
                step="0.01"
              />
            </div>

            {/* 買入日期 */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="date" className="text-right">
                買入日期
              </Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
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
                value={fee}
                onChange={(e) => setFee(e.target.value)}
                placeholder="例如：5.00"
                className="col-span-3"
                min="0"
                step="0.01"
              />
            </div>

            {/* 錯誤訊息 */}
            {error && (
              <div className="col-span-4 text-sm text-red-600 text-center">
                {error}
              </div>
            )}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleCancel}>
              取消
            </Button>
            <Button type="submit">{isEditMode ? '更新' : '新增'}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

