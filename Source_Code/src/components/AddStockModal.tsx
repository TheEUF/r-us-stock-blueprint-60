import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { lookupStock } from "@/data/stockLookup";

interface WatchlistStock {
  symbol: string;
  name: string;
  currentPrice: number;
}

interface AddStockModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (stock: WatchlistStock) => void;
}

export function AddStockModal({ isOpen, onClose, onSave }: AddStockModalProps) {
  const [symbol, setSymbol] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!symbol) {
      return;
    }

    // 查找股票資訊
    const stockInfo = lookupStock(symbol);
    
    onSave({
      symbol: symbol.toUpperCase(),
      name: stockInfo?.name || symbol,
      currentPrice: stockInfo?.currentPrice || 0,
    });

    setSymbol("");
  };

  const handleClose = () => {
    setSymbol("");
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>新增自選股票</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="symbol">股票代號</Label>
            <Input
              id="symbol"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value)}
              placeholder="例如: AAPL, MSFT, GOOGL"
              required
              autoFocus
            />
          </div>
          
          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={handleClose}>
              取消
            </Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90">
              新增
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}