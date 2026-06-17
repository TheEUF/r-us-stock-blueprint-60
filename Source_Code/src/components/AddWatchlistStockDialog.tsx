import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface AddWatchlistStockDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (symbol: string) => Promise<boolean>;
  groupNumber: number;
}

export function AddWatchlistStockDialog({
  isOpen,
  onClose,
  onAdd,
  groupNumber,
}: AddWatchlistStockDialogProps) {
  const [symbol, setSymbol] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!symbol.trim()) {
      setError("請輸入股票代碼");
      return;
    }

    setIsSubmitting(true);

    try {
      const success = await onAdd(symbol.trim().toUpperCase());
      
      if (success) {
        setSymbol("");
        onClose();
      } else {
        setError("該股票已在此群組中");
      }
    } catch (error) {
      console.error("Error adding stock:", error);
      setError("新增失敗，請稍後再試");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setSymbol("");
    setError("");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">新增自選股 - 群組{groupNumber}</h2>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="symbol">股票代碼</Label>
            <Input
              id="symbol"
              type="text"
              placeholder="例如: AAPL, TSLA, NVDA"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value.toUpperCase())}
              className="uppercase"
              disabled={isSubmitting}
            />
            {error && (
              <p className="text-sm text-red-500">{error}</p>
            )}
            <p className="text-xs text-gray-500">
              輸入美股股票代碼，系統將自動獲取股票資訊
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-2 justify-end pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isSubmitting}
            >
              取消
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || !symbol.trim()}
              className="bg-blue-500 hover:bg-blue-600"
            >
              {isSubmitting ? "新增中..." : "新增"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
