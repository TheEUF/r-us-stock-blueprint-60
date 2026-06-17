import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatAmount } from '@/lib/formatters';

interface FCNSummaryCardProps {
  formData: {
    productName?: string;
    issuer?: string;
    issuerUnit?: string;
    tenor?: string;
    couponPA?: string;
    nominalAmount?: string;
    currency?: string;
    observationFrequency?: string;
    underlyings?: Array<{ ticker: string; name: string }>;
    tradeDate?: string;
    effectiveDate?: string;
    initialFixingDate?: string;
  };
}

export const FCNSummaryCard = ({ formData }: FCNSummaryCardProps) => {
  const getTenorDisplay = () => {
    if (!formData.tenor) return '-';
    const months = parseInt(formData.tenor);
    if (isNaN(months)) return '-';
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    if (years > 0 && remainingMonths > 0) {
      return `${years}Y ${remainingMonths}M`;
    } else if (years > 0) {
      return `${years}Y`;
    } else {
      return `${months}M`;
    }
  };

  return (
    <Card className="p-6 space-y-4 bg-card border-border">
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-2">商品摘要</h3>
        <h2 className="text-lg font-semibold text-foreground">
          {formData.productName || '未命名商品'}
        </h2>
      </div>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Issuer</span>
          <span className="font-medium text-foreground">{formData.issuer || '-'}</span>
        </div>

        {formData.issuerUnit && (
          <div className="flex justify-between">
            <span className="text-muted-foreground">Desk</span>
            <span className="font-medium text-foreground text-right max-w-[180px]">
              {formData.issuerUnit}
            </span>
          </div>
        )}

        <div className="flex justify-between">
          <span className="text-muted-foreground">Tenor</span>
          <span className="font-medium text-foreground">{getTenorDisplay()}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-muted-foreground">Coupon p.a.</span>
          <span className="font-medium text-profit">
            {formData.couponPA ? `${formData.couponPA}%` : '-'}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-muted-foreground">Nominal</span>
          <span className="font-medium text-foreground">
            {formData.nominalAmount && formData.currency
              ? `${formData.currency} ${formatAmount(parseFloat(formData.nominalAmount), 0)}`
              : '-'}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-muted-foreground">Observation</span>
          <span className="font-medium text-foreground">
            {formData.observationFrequency || '-'}
          </span>
        </div>
      </div>

      {formData.underlyings && formData.underlyings.length > 0 && (
        <div className="pt-3 border-t border-border">
          <div className="text-sm text-muted-foreground mb-2">底層標的</div>
          <div className="flex flex-wrap gap-2">
            {formData.underlyings.map((u, idx) => (
              u.ticker && (
                <Badge key={idx} variant="secondary" className="font-mono">
                  {u.ticker}
                </Badge>
              )
            ))}
          </div>
        </div>
      )}

      {(formData.tradeDate || formData.effectiveDate || formData.initialFixingDate) && (
        <div className="pt-3 border-t border-border">
          <div className="text-sm text-muted-foreground mb-2">重要日期</div>
          <div className="space-y-1 text-xs">
            {formData.tradeDate && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">交易日</span>
                <span className="font-mono text-foreground">{formData.tradeDate}</span>
              </div>
            )}
            {formData.effectiveDate && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">起息日</span>
                <span className="font-mono text-foreground">{formData.effectiveDate}</span>
              </div>
            )}
            {formData.initialFixingDate && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">期初觀察日</span>
                <span className="font-mono text-foreground">{formData.initialFixingDate}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </Card>
  );
};
