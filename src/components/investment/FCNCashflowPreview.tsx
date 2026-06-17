import { Card } from '@/components/ui/card';
import { format, addMonths, addDays } from 'date-fns';
import { formatAmount } from '@/lib/formatters';

interface FCNCashflowPreviewProps {
  formData: {
    tradeDate?: string;
    effectiveDate?: string;
    initialFixingDate?: string;
    tenor?: string;
    observationFrequency?: string;
    couponPA?: string;
    nominalAmount?: string;
    currency?: string;
  };
}

export const FCNCashflowPreview = ({ formData }: FCNCashflowPreviewProps) => {
  const generateCashflows = () => {
    if (!formData.tradeDate || !formData.effectiveDate || !formData.tenor || !formData.nominalAmount || !formData.couponPA) {
      return [];
    }

    const tenor = parseInt(formData.tenor);
    const nominalAmount = parseFloat(formData.nominalAmount);
    const couponPA = parseFloat(formData.couponPA);
    const frequency = formData.observationFrequency || 'Monthly';
    
    const tradeDate = new Date(formData.tradeDate);
    const effectiveDate = new Date(formData.effectiveDate);
    const initialFixingDate = formData.initialFixingDate ? new Date(formData.initialFixingDate) : effectiveDate;
    
    // Calculate payment frequency
    let paymentInterval = 1; // months
    let paymentsPerYear = 12;
    if (frequency === 'Quarterly') {
      paymentInterval = 3;
      paymentsPerYear = 4;
    } else if (frequency === 'Semi-Annual') {
      paymentInterval = 6;
      paymentsPerYear = 2;
    }
    
    const couponPerPayment = (nominalAmount * couponPA / 100) / paymentsPerYear;
    const numberOfPayments = Math.floor(tenor / paymentInterval);
    
    const cashflows = [];
    
    // Trade Date
    cashflows.push({
      period: 0,
      date: tradeDate,
      description: '交易日 (Trade Date)',
      amount: 0,
      note: '下單日'
    });
    
    // Effective Date
    cashflows.push({
      period: 0,
      date: effectiveDate,
      description: '起息日 (Effective Date)',
      amount: -nominalAmount,
      note: '本金流出'
    });
    
    // Initial Fixing
    cashflows.push({
      period: 0,
      date: initialFixingDate,
      description: '期初觀察日 (Initial Fixing)',
      amount: 0,
      note: '底層標的定價基準日'
    });
    
    // Coupon payments
    for (let i = 1; i <= numberOfPayments; i++) {
      const couponDate = addMonths(effectiveDate, i * paymentInterval);
      cashflows.push({
        period: i,
        date: couponDate,
        description: `第 ${i} 次配息 (Coupon #${i})`,
        amount: couponPerPayment,
        note: i === numberOfPayments ? '最後一期配息' : '月配息'
      });
    }
    
    // Final Observation
    const finalObservationDate = addMonths(effectiveDate, tenor);
    cashflows.push({
      period: numberOfPayments,
      date: finalObservationDate,
      description: '期末觀察日 (Final Observation)',
      amount: 0,
      note: '判定是否 KI'
    });
    
    // Maturity
    const maturityDate = addDays(finalObservationDate, 3);
    cashflows.push({
      period: numberOfPayments,
      date: maturityDate,
      description: '到期日 (Maturity)',
      amount: nominalAmount,
      note: '本金返還'
    });
    
    return cashflows;
  };

  const cashflows = generateCashflows();

  if (cashflows.length === 0) {
    return (
      <Card className="p-6">
        <h3 className="text-sm font-medium text-muted-foreground mb-2">現金流預估</h3>
        <p className="text-xs text-muted-foreground">請先填寫基本資料以生成現金流預估</p>
      </Card>
    );
  }

  return (
    <Card className="p-6 space-y-4 bg-card border-border">
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-2">現金流預估</h3>
        <p className="text-xs text-muted-foreground">基於輸入條件的預估時程與金額</p>
      </div>

      <div className="space-y-2 max-h-[400px] overflow-y-auto">
        <div className="grid grid-cols-12 gap-2 text-xs font-medium text-muted-foreground pb-2 border-b sticky top-0 bg-card">
          <div className="col-span-1">期別</div>
          <div className="col-span-3">日期</div>
          <div className="col-span-5">說明</div>
          <div className="col-span-3 text-right">現金流</div>
        </div>
        
        {cashflows.map((cf, idx) => (
          <div 
            key={idx} 
            className={`grid grid-cols-12 gap-2 text-xs py-2 border-b border-border/50 ${
              cf.amount !== 0 ? 'bg-muted/30' : ''
            }`}
          >
            <div className="col-span-1 text-muted-foreground">
              {cf.period > 0 ? cf.period : '—'}
            </div>
            <div className="col-span-3 font-mono text-foreground">
              {format(cf.date, 'yyyy-MM-dd')}
            </div>
            <div className="col-span-5">
              <div className="font-medium text-foreground">{cf.description}</div>
              <div className="text-muted-foreground text-[10px]">{cf.note}</div>
            </div>
            <div className={`col-span-3 text-right font-mono font-medium ${
              cf.amount > 0 ? 'text-profit' : cf.amount < 0 ? 'text-loss' : 'text-muted-foreground'
            }`}>
              {cf.amount === 0 ? '—' : (
                <>
                  {cf.amount > 0 ? '+' : ''}
                  {formData.currency || 'USD'} {formatAmount(cf.amount, 0)}
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
