import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Stock } from "@/components/PortfolioContent";

interface EditStockModalProps {
  isOpen: boolean;
  stock: Stock;
  onClose: () => void;
  onSave: (stock: Omit<Stock, 'id' | 'marketValue' | 'unrealizedGain' | 'unrealizedGainPct'>) => void;
}

export function EditStockModal({ isOpen, stock, onClose, onSave }: EditStockModalProps) {
  const [formData, setFormData] = useState({
    symbol: "",
    name: "",
    quantity: "",
    costPrice: "",
    currentPrice: "",
  });

  useEffect(() => {
    if (stock) {
      setFormData({
        symbol: stock.symbol,
        name: stock.name,
        quantity: stock.quantity.toString(),
        costPrice: stock.costPrice.toString(),
        currentPrice: stock.currentPrice.toString(),
      });
    }
  }, [stock]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.symbol || !formData.name || !formData.quantity || !formData.costPrice) {
      return;
    }

    onSave({
      symbol: formData.symbol.toUpperCase(),
      name: formData.name,
      quantity: parseInt(formData.quantity),
      costPrice: parseFloat(formData.costPrice),
      currentPrice: parseFloat(formData.currentPrice) || parseFloat(formData.costPrice),
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>編輯股票</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="symbol">股票代號</Label>
            <Input
              id="symbol"
              value={formData.symbol}
              onChange={(e) => setFormData(prev => ({ ...prev, symbol: e.target.value }))}
              placeholder="例如: AAPL"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="name">股票名稱</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="例如: Apple Inc."
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="quantity">持有數量</Label>
            <Input
              id="quantity"
              type="number"
              value={formData.quantity}
              onChange={(e) => setFormData(prev => ({ ...prev, quantity: e.target.value }))}
              placeholder="例如: 100"
              min="1"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="costPrice">成本價</Label>
            <Input
              id="costPrice"
              type="number"
              step="0.01"
              value={formData.costPrice}
              onChange={(e) => setFormData(prev => ({ ...prev, costPrice: e.target.value }))}
              placeholder="例如: 150.00"
              min="0"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="currentPrice">現價（自動帶入）</Label>
            <Input
              id="currentPrice"
              type="number"
              step="0.01"
              value={formData.currentPrice}
              onChange={(e) => setFormData(prev => ({ ...prev, currentPrice: e.target.value }))}
              placeholder="現價將自動更新"
              min="0"
              className="bg-muted"
              readOnly
            />
          </div>
          
          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              取消
            </Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90">
              更新
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}