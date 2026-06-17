import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { BondWithGain } from '@/hooks/usePortfolioBonds';

interface AddBondDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (
    issuer: string,
    rating: string,
    isinCode: string,
    marketValue: number,
    cost: number,
    couponRate: number
  ) => void;
  editingBond?: BondWithGain | null;
}

export function AddBondDialog({ open, onOpenChange, onSubmit, editingBond }: AddBondDialogProps) {
  const [issuer, setIssuer] = useState('');
  const [rating, setRating] = useState('');
  const [isinCode, setIsinCode] = useState('');
  const [marketValue, setMarketValue] = useState('');
  const [cost, setCost] = useState('');
  const [couponRate, setCouponRate] = useState('');

  // 當編輯債券時，填充表單
  useEffect(() => {
    if (editingBond) {
      setIssuer(editingBond.issuer);
      setRating(editingBond.rating);
      setIsinCode(editingBond.isinCode);
      setMarketValue(editingBond.marketValue.toString());
      setCost(editingBond.cost.toString());
      setCouponRate(editingBond.couponRate.toString());
    } else {
      // 重置表單
      setIssuer('');
      setRating('');
      setIsinCode('');
      setMarketValue('');
      setCost('');
      setCouponRate('');
    }
  }, [editingBond, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const marketValueNum = parseFloat(marketValue);
    const costNum = parseFloat(cost);
    const couponRateNum = parseFloat(couponRate);

    if (!issuer || !rating || !isinCode || isNaN(marketValueNum) || isNaN(costNum) || isNaN(couponRateNum)) {
      alert('請填寫所有必填欄位');
      return;
    }

    onSubmit(issuer, rating, isinCode, marketValueNum, costNum, couponRateNum);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{editingBond ? '編輯債券' : '新增債券'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="issuer">
              發行者 <span className="text-red-500">*</span>
            </Label>
            <Input
              id="issuer"
              value={issuer}
              onChange={(e) => setIssuer(e.target.value)}
              placeholder="例如：台積電、美國"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="rating">
              信用評級 <span className="text-red-500">*</span>
            </Label>
            <Input
              id="rating"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              placeholder="例如：AA+、AAA"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="isinCode">
              ISIN Code <span className="text-red-500">*</span>
            </Label>
            <Input
              id="isinCode"
              value={isinCode}
              onChange={(e) => setIsinCode(e.target.value)}
              placeholder="例如：TW1234567890"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="marketValue">
              現值 <span className="text-red-500">*</span>
            </Label>
            <Input
              id="marketValue"
              type="number"
              step="0.01"
              value={marketValue}
              onChange={(e) => setMarketValue(e.target.value)}
              placeholder="例如：485000"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="cost">
              成本 <span className="text-red-500">*</span>
            </Label>
            <Input
              id="cost"
              type="number"
              step="0.01"
              value={cost}
              onChange={(e) => setCost(e.target.value)}
              placeholder="例如：500000"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="couponRate">
              票息 (%) <span className="text-red-500">*</span>
            </Label>
            <Input
              id="couponRate"
              type="number"
              step="0.01"
              value={couponRate}
              onChange={(e) => setCouponRate(e.target.value)}
              placeholder="例如：4.25"
              required
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              取消
            </Button>
            <Button type="submit">
              {editingBond ? '更新' : '新增'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
