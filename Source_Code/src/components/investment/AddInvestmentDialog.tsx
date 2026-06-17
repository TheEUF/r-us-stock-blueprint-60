import { useState, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { StructuredProductForm } from './StructuredProductForm';
import { StockBondForm } from './StockBondForm';
import { useToast } from '@/hooks/use-toast';
import { UnderlyingAsset, Investment, StructuredInvestment, BondInvestment, StockInvestment } from '@/types/investment';

interface AddInvestmentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (investment: Investment) => void;
}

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

export const AddInvestmentDialog = ({ open, onOpenChange, onSave }: AddInvestmentDialogProps) => {
  const [structuredFormData, setStructuredFormData] = useState<any>({});
  const [activeTab, setActiveTab] = useState('stock');
  const { toast } = useToast();
  
  const validateFormRef = useRef<(() => { isValid: boolean; errors: string[] }) | null>(null);
  const getFormDataRef = useRef<(() => any) | null>(null);
  
  // Stock/Bond form refs
  const stockBondValidateRef = useRef<(() => { isValid: boolean; errors: string[] }) | null>(null);
  const stockBondGetFormDataRef = useRef<(() => any) | null>(null);

  const handleSave = () => {
    // For now, only handle structured products (FCN) validation
    if (activeTab === 'structured') {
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

      // Get the form data
      const formData = getFormDataRef.current();
      
      // Convert underlyings (all up to 5)
      const convertedUnderlyings = convertFormUnderlyingsToInvestment(formData.underlyings || []);
      
      // Calculate maturityDate from effectiveDate + tenor if not provided
      const tenor = parseInt(formData.tenor) || 12;
      let maturityDate = formData.maturityDate || '';
      if (!maturityDate && formData.effectiveDate) {
        const effective = new Date(formData.effectiveDate);
        effective.setMonth(effective.getMonth() + tenor);
        maturityDate = effective.toISOString().split('T')[0];
      }
      
      // Create complete FCN Investment object
      const newInvestment: StructuredInvestment = {
        id: `structured-${Date.now()}`,
        type: 'structured',
        clientId: 'client-1',
        clientName: 'Zhang Wei',
        name: formData.productName || '未命名 FCN',
        currency: formData.currency || 'USD',
        market: formData.market || 'US',
        productType: formData.productType || 'FCN',
        issuer: formData.issuer || '',
        issuerUnit: formData.issuerUnit || '',
        structurerName: formData.structurerName || '',
        salesPerson: formData.salesPerson || '',
        tenor: tenor,
        nominalAmount: parseFloat(formData.nominalAmount) || 0,
        initialInvestment: parseFloat(formData.nominalAmount) || 0,
        currentValue: parseFloat(formData.nominalAmount) || 0,
        averageCost: parseFloat(formData.nominalAmount) || 0,
        unrealizedPnL: 0,
        unrealizedPnLPercent: 0,
        tradeDate: formData.tradeDate || '',
        effectiveDate: formData.effectiveDate || '',
        nonCallPeriod: parseInt(formData.nonCallPeriodMonths) || 1,
        initialFixingDate: formData.initialFixingDate || '',
        maturityDate: maturityDate,
        couponPA: parseFloat(formData.couponRate) || 0,
        strike: parseFloat(formData.strikeLevel) || 100,
        koLevel: parseFloat(formData.koLevel) || 105,
        kiLevel: parseFloat(formData.kiLevel) || 70,
        observationFrequency: formData.observationFrequency || 'monthly',
        knockInType: formData.knockInType || 'continuous',
        redemptionType: formData.redemptionType || 'cash',
        underlyings: convertedUnderlyings,
        currentStatus: 'normal',
        status: 'active',
        entryDate: formData.tradeDate || new Date().toISOString().split('T')[0],
        holdingDays: 0,
        institution: formData.issuer || '',
        lastUpdated: new Date().toISOString(),
        lastModifiedAt: new Date().toISOString(),
        lastModifiedBy: 'RM: User',
        notes: formData.remarks || '',
      };
      
      // Call onSave to pass back to parent
      onSave(newInvestment);
      
      toast({
        title: "新增成功",
        description: `已成功新增 FCN 投資「${formData.productName || '未命名商品'}」（含 ${convertedUnderlyings.length} 檔底層標的）`,
        variant: "default"
      });
      
      // Close dialog after successful save
      onOpenChange(false);
    } else if (activeTab === 'bond') {
      // Handle bond save
      if (!stockBondValidateRef.current || !stockBondGetFormDataRef.current) {
        toast({ title: "錯誤", description: "表單尚未就緒", variant: "destructive" });
        return;
      }

      const validation = stockBondValidateRef.current();
      if (!validation.isValid) {
        toast({
          title: "表單驗證失敗",
          description: (
            <div className="space-y-1">
              <p>請檢查以下欄位：</p>
              <ul className="list-disc list-inside text-sm">
                {validation.errors.map((error, i) => <li key={i}>{error}</li>)}
              </ul>
            </div>
          ),
          variant: "destructive"
        });
        return;
      }

      const formData = stockBondGetFormDataRef.current();
      
      const newBond: BondInvestment = {
        id: `bond-${Date.now()}`,
        type: 'bond',
        clientId: 'client-1',
        clientName: 'Zhang Wei',
        name: formData.name,
        isin: formData.isin,
        currency: formData.currency,
        market: formData.market,
        bondType: formData.bondType || 'corporate',
        faceValue: parseFloat(formData.faceValue) || 0,
        couponRate: parseFloat(formData.couponRate) || 0,
        couponFrequency: formData.couponFrequency || '半年',
        maturityDate: formData.maturityDate,
        issueDate: formData.issueDate || '',
        issuer: formData.issuer || '',
        rating: formData.ratingSpGroup || formData.rating || '',
        industry: formData.industry || '',
        ratingSpGroup: formData.ratingSpGroup || '',
        ratingMoodys: formData.ratingMoodys || '',
        ratingFitch: formData.ratingFitch || '',
        issuerDescription: formData.issuerDescription || '',
        bidPrice: parseFloat(formData.bidPrice) || undefined,
        askPrice: parseFloat(formData.askPrice) || undefined,
        ytm: parseFloat(formData.ytm) || undefined,
        accruedInterest: parseFloat(formData.accruedInterest) || undefined,
        outstandingAmount: parseFloat(formData.outstandingAmount) || undefined,
        minInvestment: parseFloat(formData.minInvestment) || undefined,
        minIncrement: parseFloat(formData.minIncrement) || undefined,
        couponType: formData.couponType as 'fixed' | 'floating' | 'zero' || 'fixed',
        nextCouponDate: formData.nextCouponDate || '',
        maturityType: formData.maturityType || '',
        seniority: formData.seniority as 'senior' | 'subordinated' | 'junior' || undefined,
        defaultProbability1Y: parseFloat(formData.defaultProbability1Y) || undefined,
        tlacMrel: formData.tlacMrel || '',
        initialInvestment: parseFloat(formData.faceValue) || 0,
        currentValue: parseFloat(formData.faceValue) || 0,
        averageCost: parseFloat(formData.purchasePrice) || parseFloat(formData.faceValue) || 0,
        unrealizedPnL: 0,
        unrealizedPnLPercent: 0,
        status: 'active',
        entryDate: formData.entryDate || new Date().toISOString().split('T')[0],
        holdingDays: 0,
        institution: formData.institution || '',
        institutionUnit: formData.institutionUnit || '',
        salesPerson: formData.salesPerson || '',
        rmName: formData.rmName || '',
        lastUpdated: new Date().toISOString(),
        notes: formData.notes || '',
      };
      
      onSave(newBond);
      toast({ title: "新增成功", description: `已成功新增債券「${formData.name}」` });
      onOpenChange(false);
      
    } else if (activeTab === 'stock') {
      // Handle stock save
      if (!stockBondValidateRef.current || !stockBondGetFormDataRef.current) {
        toast({ title: "錯誤", description: "表單尚未就緒", variant: "destructive" });
        return;
      }

      const validation = stockBondValidateRef.current();
      if (!validation.isValid) {
        toast({
          title: "表單驗證失敗",
          description: (
            <div className="space-y-1">
              <p>請檢查以下欄位：</p>
              <ul className="list-disc list-inside text-sm">
                {validation.errors.map((error, i) => <li key={i}>{error}</li>)}
              </ul>
            </div>
          ),
          variant: "destructive"
        });
        return;
      }

      const formData = stockBondGetFormDataRef.current();
      
      const newStock: StockInvestment = {
        id: `stock-${Date.now()}`,
        type: 'stock',
        clientId: 'client-1',
        clientName: 'Zhang Wei',
        name: formData.name,
        ticker: formData.ticker,
        currency: formData.currency,
        market: formData.market,
        shares: parseFloat(formData.shares) || 0,
        currentPrice: parseFloat(formData.currentPrice) || 0,
        initialInvestment: (parseFloat(formData.shares) || 0) * (parseFloat(formData.avgCost) || 0),
        currentValue: (parseFloat(formData.shares) || 0) * (parseFloat(formData.currentPrice) || 0),
        averageCost: parseFloat(formData.avgCost) || 0,
        unrealizedPnL: 0,
        unrealizedPnLPercent: 0,
        status: 'active',
        entryDate: formData.entryDate || new Date().toISOString().split('T')[0],
        holdingDays: 0,
        institution: formData.institution || '',
        lastUpdated: new Date().toISOString(),
        notes: formData.notes || '',
      };
      
      // Calculate PnL
      newStock.unrealizedPnL = newStock.currentValue - newStock.initialInvestment;
      newStock.unrealizedPnLPercent = newStock.initialInvestment > 0 
        ? (newStock.unrealizedPnL / newStock.initialInvestment) * 100 
        : 0;
      
      onSave(newStock);
      toast({ title: "新增成功", description: `已成功新增股票「${formData.name}」` });
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>新增庫存</DialogTitle>
        </DialogHeader>
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 min-h-0 flex flex-col">
          <TabsList className="grid w-full grid-cols-3 shrink-0">
            <TabsTrigger value="stock">股票</TabsTrigger>
            <TabsTrigger value="bond">債券</TabsTrigger>
            <TabsTrigger value="structured">結構債 FCN/ELN</TabsTrigger>
          </TabsList>
          
          <TabsContent value="stock" className="flex-1 overflow-y-auto">
            <StockBondForm 
              type="stock" 
              onValidate={stockBondValidateRef}
              onGetFormData={stockBondGetFormDataRef}
            />
          </TabsContent>

          <TabsContent value="bond" className="flex-1 overflow-y-auto">
            <StockBondForm 
              type="bond" 
              onValidate={stockBondValidateRef}
              onGetFormData={stockBondGetFormDataRef}
            />
          </TabsContent>
          
          <TabsContent value="structured" className="flex-1 overflow-y-auto">
            <StructuredProductForm 
              onFormChange={setStructuredFormData}
              onValidate={validateFormRef}
              onGetFormData={getFormDataRef}
            />
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-2 pt-4 border-t shrink-0 bg-background">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            取消
          </Button>
          <Button onClick={handleSave}>儲存</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
