import * as React from "react";
import { cn } from "@/lib/utils";
import { formatAmount, parseFormattedAmount } from "@/lib/formatters";

export interface AmountInputProps extends Omit<React.ComponentProps<"input">, "onChange"> {
  value: string;
  onChange: (value: string) => void;
  decimals?: number;
  prefix?: string;
}

const AmountInput = React.forwardRef<HTMLInputElement, AmountInputProps>(
  ({ className, value, onChange, decimals = 0, prefix, ...props }, ref) => {
    const [displayValue, setDisplayValue] = React.useState("");
    const [isFocused, setIsFocused] = React.useState(false);

    // Update display value when value prop changes
    React.useEffect(() => {
      if (!isFocused && value) {
        const numValue = parseFloat(value);
        if (!isNaN(numValue)) {
          const formatted = formatAmount(numValue, decimals);
          setDisplayValue(prefix ? `${prefix}${formatted}` : formatted);
        } else {
          setDisplayValue(value);
        }
      } else if (!isFocused && !value) {
        setDisplayValue("");
      }
    }, [value, isFocused, decimals, prefix]);

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true);
      // Show raw number on focus
      setDisplayValue(value);
      props.onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);
      // Format on blur
      if (value) {
        const numValue = parseFloat(value);
        if (!isNaN(numValue)) {
          const formatted = formatAmount(numValue, decimals);
          setDisplayValue(prefix ? `${prefix}${formatted}` : formatted);
        }
      }
      props.onBlur?.(e);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const inputValue = e.target.value;
      // Remove any non-numeric characters except decimal point and minus
      const cleanValue = inputValue.replace(/[^0-9.-]/g, "");
      setDisplayValue(inputValue);
      onChange(cleanValue);
    };

    return (
      <input
        type={isFocused ? "number" : "text"}
        className={cn(
          "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm font-mono",
          className,
        )}
        value={isFocused ? value : displayValue}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        ref={ref}
        {...props}
      />
    );
  },
);
AmountInput.displayName = "AmountInput";

export { AmountInput };
