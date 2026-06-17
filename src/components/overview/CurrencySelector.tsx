import { Currency, CURRENCY_SYMBOLS } from '@/types/investment';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DollarSign } from 'lucide-react';

interface CurrencySelectorProps {
  value: Currency;
  onValueChange: (value: Currency) => void;
}

export const CurrencySelector = ({ value, onValueChange }: CurrencySelectorProps) => {
  const currencies: { value: Currency; label: string }[] = [
    { value: 'USD', label: `美元 (${CURRENCY_SYMBOLS.USD})` },
    { value: 'TWD', label: `新台幣 (${CURRENCY_SYMBOLS.TWD})` },
    { value: 'HKD', label: `港幣 (${CURRENCY_SYMBOLS.HKD})` },
    { value: 'CNY', label: `人民幣 (${CURRENCY_SYMBOLS.CNY})` },
    { value: 'JPY', label: `日圓 (${CURRENCY_SYMBOLS.JPY})` },
  ];

  return (
    <div className="flex items-center gap-2">
      <DollarSign className="h-4 w-4 text-muted-foreground" />
      <span className="text-sm font-medium text-muted-foreground">基準貨幣：</span>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="選擇貨幣" />
        </SelectTrigger>
        <SelectContent>
          {currencies.map((currency) => (
            <SelectItem key={currency.value} value={currency.value}>
              {currency.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
