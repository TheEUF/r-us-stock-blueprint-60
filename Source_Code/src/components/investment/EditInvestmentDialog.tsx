import { useState, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { StructuredProductForm } from './StructuredProductForm';
import { StockBondForm } from './StockBondForm';
import { useToast } from '@/hooks/use-toast';
import { Investment, StructuredInvestment, StockInvestment, BondInvestment, UnderlyingAsset } from '@/types/investment';

interface EditInvestmentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  investment: Investment | null;
  onSave: (investment: Investment) => void;
}

export const EditInvestmentDialog = ({ open, onOpenChange, investment, onSave }: EditInvestmentDialogProps) => {
  const [structuredFormData, setStructuredFormData] = useState<any>({});
  const { toast } = useToast();
  
  const validateFormRef = useRef<(() => { isValid: boolean; errors: string[] }) | null>(null);
  const getFormDataRef = useRef<(() => any) | null>(null);

  const getDialogTitle = () => {
    if (!investment) return '編輯庫存';
    if (investment.type === 'stock') return '編輯股票庫存';
    if (investment.type === 'bond') return '編輯債券庫存';
    return '編輯 FCN 庫存';
  };

  // Convert investment to form data for structured products
  const getStructuredInitialData = () => {
    if (!investment || investment.type !== 'structured') return undefined;
    const structured = investment as StructuredInvestment;
    
    return {
      productName: structured.name,
      productType: structured.productType || 'FCN',
      currency: structured.currency,
      issuer: structured.issuer || '',
      tenor: structured.tenor?.toString() || '',
      nominalAmount: structured.nominalAmount?.toString() || '',
      couponPA: structured.couponPA?.toString() || '',
      strike: structured.strike?.toString() || '',
      koLevel: structured.koLevel?.toString() || '',
      kiLevel: structured.kiLevel?.toString() || '',
      observationFrequency: structured.observationFrequency || '',
      knockInType: structured.knockInType || 'European',
      issuerUnit: structured.issuerUnit || '',
      structurerName: structured.structurerName || '',
      salesPerson: structured.salesPerson || '',
      notes: structured.notes || '',
      tradeDate: structured.tradeDate || '',
      effectiveDate: structured.effectiveDate || '',
      nonCallPeriod: structured.nonCallPeriod?.toString() || '1',
      initialFixingDate: structured.initialFixingDate || '',
      underlyings: structured.underlyings?.map(u => ({
        ticker: u.ticker,
        name: u.name || '',
        fixingPrice: u.fixingPrice?.toString() || '',
        priceSourceMode: u.priceSourceMode || 'manual' as const,
        pricingDate: u.pricingDate || structured.initialFixingDate || '',
        pricingSession: u.pricingSession || 'close' as const,
        systemPrice: u.systemPrice?.toString() || '',
        officialContractPrice: u.officialContractPrice?.toString() || '',
        priceDiff: u.priceDiff || ''
      })) || []
    };
  };

  // Convert investment to form data for stock/bond
  const getStockBondInitialData = () => {
    if (!investment) return undefined;
    
    if (investment.type === 'stock') {
      const stock = investment as StockInvestment;
      return {
        name: stock.name,
        ticker: stock.ticker || '',
        market: stock.market,
        currency: stock.currency,
        entryDate: stock.entryDate || '',
        shares: stock.shares?.toString() || '',
        avgCost: stock.averageCost?.toString() || '',
        currentPrice: stock.currentPrice?.toString() || '',
        institution: stock.institution || '',
        institutionUnit: stock.institutionUnit || '',
        salesPerson: stock.salesPerson || '',
        rmName: stock.rmName || '',
        notes: stock.notes || ''
      };
    }
    
    if (investment.type === 'bond') {
      const bond = investment as BondInvestment;
      return {
        name: bond.name,
        isin: bond.isin || '',
        market: bond.market,
        bondType: bond.bondType,
        currency: bond.currency,
        entryDate: bond.entryDate || '',
        faceValue: bond.faceValue?.toString() || '',
        purchasePrice: bond.averageCost?.toString() || '',
        couponRate: bond.couponRate?.toString() || '',
        maturityDate: bond.maturityDate || '',
        issuer: bond.issuer || '',
        rating: bond.rating || '',
        institution: bond.institution || '',
        institutionUnit: bond.institutionUnit || '',
        salesPerson: bond.salesPerson || '',
        rmName: bond.rmName || '',
        notes: bond.notes || ''
      };
    }
    
    return undefined;
  };

  // Convert form underlyings to investment underlyings format (supports up to 5)
  const convertFormUnderlyingsToInvestment = (formUnderlyings: any[]): UnderlyingAsset[] => {
    return formUnderlyings
      .filter(u => u.ticker && u.fixingPrice) // Only include valid underlyings
      .slice(0, 5) // Ensure max 5
      .map(u => ({
        ticker: u.ticker,
        name: u.name || '',
        fixingPrice: parseFloat(u.fixingPrice) || 0,
        currentPrice: parseFloat(u.systemPrice) || undefined,
        priceSourceMode: u.priceSourceMode || 'manual',
        pricingDate: u.pricingDate || '',
        pricingSession: u.pricingSession || 'close',
        systemPrice: parseFloat(u.systemPrice) || undefined,
        officialContractPrice: parseFloat(u.officialContractPrice) || undefined,
        priceDiff: u.priceDiff || '',
        hasKoMemory: false,
        koMemoryDates: []
      }));
  };

  const handleSave = () => {
    if (!investment) return;

    if (investment.type === 'structured') {
      if (!validateFormRef.current || !getFormDataRef.current) {
        toast({
          title: "錯誤",
          description: "表單尚未就緒，請稍後再試",
          variant: "destructive"
        });
        return;
      }

      const validation = validateFormRef.current();
      
      if (!validation.isValid) {
        toast({
          title: "表單驗證失敗",
          description: (
            <div className="space-y-1">
              <p>請檢查以下欄位：</p>
              <ul className="list-disc list-inside text-sm">
                {validation.errors.map((error, i) => (
                  <li key={i}>{error}</li>
                ))}
              </ul>
            </div>
          ),
          variant: "destructive"
        });
        return;
      }

      const formData = getFormDataRef.current();
      console.log('Updating FCN investment with form data:', formData);
      
      // Convert underlyings from form format to investment format (all 5 if present)
      const convertedUnderlyings = convertFormUnderlyingsToInvestment(formData.underlyings || []);
      
      // Merge form data into investment object
      const updatedInvestment: StructuredInvestment = {
        ...(investment as StructuredInvestment),
        // Update product name - this is the key fix!
        name: formData.productName || investment.name,
        productType: formData.productType || (investment as StructuredInvestment).productType,
        currency: formData.currency || investment.currency,
        issuer: formData.issuer || (investment as StructuredInvestment).issuer,
        tenor: parseInt(formData.tenor) || (investment as StructuredInvestment).tenor,
        nominalAmount: parseFloat(formData.nominalAmount) || (investment as StructuredInvestment).nominalAmount,
        couponPA: parseFloat(formData.couponPA) || (investment as StructuredInvestment).couponPA,
        strike: parseFloat(formData.strike) || (investment as StructuredInvestment).strike,
        koLevel: parseFloat(formData.koLevel) || (investment as StructuredInvestment).koLevel,
        kiLevel: parseFloat(formData.kiLevel) || (investment as StructuredInvestment).kiLevel,
        observationFrequency: formData.observationFrequency || (investment as StructuredInvestment).observationFrequency,
        knockInType: formData.knockInType || (investment as StructuredInvestment).knockInType,
        issuerUnit: formData.issuerUnit || (investment as StructuredInvestment).issuerUnit,
        structurerName: formData.structurerName || (investment as StructuredInvestment).structurerName,
        salesPerson: formData.salesPerson || (investment as StructuredInvestment).salesPerson,
        notes: formData.notes || (investment as StructuredInvestment).notes,
        tradeDate: formData.tradeDate || (investment as StructuredInvestment).tradeDate,
        effectiveDate: formData.effectiveDate || (investment as StructuredInvestment).effectiveDate,
        nonCallPeriod: parseInt(formData.nonCallPeriod) || (investment as StructuredInvestment).nonCallPeriod,
        initialFixingDate: formData.initialFixingDate || (investment as StructuredInvestment).initialFixingDate,
        // Key fix: All underlyings (up to 5) are now saved
        underlyings: convertedUnderlyings.length > 0 
          ? convertedUnderlyings 
          : (investment as StructuredInvestment).underlyings,
        lastModifiedAt: new Date().toISOString(),
        lastModifiedBy: 'RM: User' // TODO: Get actual user name
      };
      
      toast({
        title: "庫存已更新",
        description: `已成功更新「${updatedInvestment.name}」`,
      });
      
      onSave(updatedInvestment);
      onOpenChange(false);
    } else {
      // For stock and bond
      toast({
        title: "庫存已更新",
        description: `已成功更新「${investment.name}」`,
      });
      
      onSave(investment);
      onOpenChange(false);
    }
  };

  if (!investment) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>{getDialogTitle()}</DialogTitle>
        </DialogHeader>
        
        <div className="flex-1 min-h-0 overflow-y-auto">
          {investment.type === 'structured' ? (
            <StructuredProductForm 
              onFormChange={setStructuredFormData}
              onValidate={validateFormRef}
              onGetFormData={getFormDataRef}
              initialData={getStructuredInitialData()}
              isEditMode={true}
            />
          ) : (
            <StockBondForm 
              type={investment.type as 'stock' | 'bond'} 
              initialData={getStockBondInitialData()}
              isEditMode={true}
            />
          )}
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t shrink-0 bg-background">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            取消
          </Button>
          <Button onClick={handleSave}>儲存變更</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
