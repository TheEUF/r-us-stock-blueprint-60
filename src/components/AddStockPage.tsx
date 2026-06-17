import { useState, useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Stock } from "@/components/PortfolioContent";
import { lookupStock } from "@/data/stockLookup";

interface AddStockPageProps {
  onBack: () => void;
  onSave: (stock: Omit<Stock, 'id' | 'marketValue' | 'unrealizedGain' | 'unrealizedGainPct'>) => void;
}

export function AddStockPage({ onBack, onSave }: AddStockPageProps) {
  const [formData, setFormData] = useState({
    symbol: "",
    name: "",
    quantity: "",
    costPrice: "",
    currentPrice: "",
  });

  // Auto-populate name and current price when symbol changes
  useEffect(() => {
    if (formData.symbol) {
      const stockInfo = lookupStock(formData.symbol);
      if (stockInfo) {
        setFormData(prev => ({
          ...prev,
          name: stockInfo.name,
          currentPrice: stockInfo.currentPrice.toString(),
        }));
      }
    }
  }, [formData.symbol]);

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
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 bg-background border-b border-border p-4">
        <div className="flex items-center space-x-3">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-lg font-semibold">新增股票</h1>
        </div>
      </div>

      {/* Form */}
      <div className="p-4">
        <Card>
          <CardHeader>
            <CardTitle>股票資訊</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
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
                <Label htmlFor="name">股票名稱（自動帶入）</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="輸入股票代號後自動帶入"
                  className="bg-muted"
                  readOnly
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
              
              <div className="pt-6">
                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90"
                  size="lg"
                >
                  新增
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}