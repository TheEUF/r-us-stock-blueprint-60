import { useState, useEffect } from "react";
import { Search, Filter, MoreHorizontal, ChevronDown, ChevronRight, Plus, TrendingUp, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useIsMobile } from "@/hooks/use-mobile";
import { PortfolioStocksList } from "./PortfolioStocksList";
import { PortfolioBondsList } from "./PortfolioBondsList";
import { AddStockDialog } from "./AddStockDialog";
import { AddBondDialog } from "./AddBondDialog";
import { usePortfolioStocks } from "@/hooks/usePortfolioStocks";
import { usePortfolioBonds } from "@/hooks/usePortfolioBonds";
import { usePortfolioStructuredNotes } from "@/hooks/usePortfolioStructuredNotes";
import AddStructuredNoteDialog from "./AddStructuredNoteDialog";
import PortfolioStructuredNotesList from "./PortfolioStructuredNotesList";
import mockBonds from "@/data/mockBonds.json";

// 顏色規則
const colors = {
  primary: "#1A1A1A",      // 主字
  secondary: "#666666",    // 次字
  divider: "#EAEAEA",      // 分隔線
  brand: "#0097DC",        // 品牌藍
  gain: "#E74C3C",         // 獲利紅 (紅賺)
  loss: "#27AE60",         // 虧損綠 (綠賠)
  priceUp: "#E74C3C",      // 上漲紅
  priceDown: "#27AE60",    // 下跌綠
};

// 模擬數據
const mockPortfolioData = {
  overview: {
    totalValue: 1250000,
    totalCost: 1205000,
    totalGain: 45000,
    totalGainPct: 3.75,
    todayGain: 12500,
    todayGainPct: 1.01,
    unrealizedGain: 45000,
    unrealizedGainPct: 3.75,
    availableCash: 50000,
    lastUpdate: "2024-01-15 15:30:25",
    currency: "USD",
    valuationSource: "實時"
  },
  allocation: {
    stocks: 68,
    bonds: 21,
    structured: 11
  },
  stocks: [
    {
      id: "1",
      symbol: "AAPL",
      name: "Apple Inc.",
      logo: "🍎",
      quantity: 100,
      currentPrice: 181.52,
      priceChange: 2.34,
      priceChangePct: 1.31,
      marketValue: 18152,
      unrealizedGain: 3232,
      unrealizedGainPct: 3.7,
      batches: [
        { date: "2023-01-15", quantity: 50, cost: 150.00, currentPrice: 181.52, fees: 7.50, gain: 1576 },
        { date: "2023-06-20", quantity: 50, cost: 165.60, currentPrice: 181.52, fees: 8.28, gain: 1656 }
      ],
      dividend: {
        next: "2024-02-15",
        exDate: "2024-02-09",
        amount: 0.24
      }
    },
    {
      id: "2",
      symbol: "MSFT",
      name: "Microsoft Corporation",
      logo: "🪟",
      quantity: 50,
      currentPrice: 378.91,
      priceChange: -1.23,
      priceChangePct: -0.32,
      marketValue: 18945.5,
      unrealizedGain: -1254.5,
      unrealizedGainPct: -6.2,
      batches: [
        { date: "2023-03-10", quantity: 50, cost: 404.00, currentPrice: 378.91, fees: 20.20, gain: -1254.5 }
      ],
      dividend: {
        next: "2024-03-14",
        exDate: "2024-03-08",
        amount: 0.75
      }
    }
  ],
  bonds: [
    {
      id: "1",
      name: "台積電公司債 2028",
      category: "公司債",
      issuer: "台積電",
      isin: "TW1234567890",
      faceValue: 500000,
      marketValue: 485000,
      couponRate: 4.25,
      maturityDate: "2028-03-15",
      cleanPrice: 97.00,
      dirtyPrice: 97.25,
      ytm: 4.1,
      priceChange: 0.15,
      priceChangePct: 0.15,
      unrealizedGain: -15000,
      unrealizedGainPct: -3.0,
      creditRating: "AA+",
      repaymentPriority: "普通",
      distributionDate: "2024-03-31",
      currency: "TWD",
      details: {
        faceAmount: 500000,
        buyPrice: 100.00,
        sellPrice: 97.00,
        accruedInterest: 1250,
        receivedInterest: 8500,
        currentCleanPrice: 97.00,
        currentDirtyPrice: 97.25,
        ytm: 4.1,
        ytw: 4.2,
        couponFrequency: "半年",
        nextPayment: "2024-03-31",
        callable: false,
        puttable: false,
        buyExchangeRate: 31.2
      },
      riskBadges: ["AA+"]
    },
    {
      id: "2",
      name: "美國政府債券 2030",
      category: "政府公債",
      issuer: "美國",
      isin: "US912828XH65",
      faceValue: 1000000,
      marketValue: 1025000,
      couponRate: 3.5,
      maturityDate: "2030-12-31",
      cleanPrice: 102.50,
      dirtyPrice: 102.75,
      ytm: 3.75,
      priceChange: 0.25,
      priceChangePct: 0.25,
      unrealizedGain: 25000,
      unrealizedGainPct: 2.5,
      creditRating: "AAA",
      repaymentPriority: "優先",
      distributionDate: "2024-06-30",
      currency: "USD",
      details: {
        faceAmount: 1000000,
        buyPrice: 100.00,
        sellPrice: 102.50,
        accruedInterest: 2500,
        receivedInterest: 17500,
        currentCleanPrice: 102.50,
        currentDirtyPrice: 102.75,
        ytm: 3.75,
        ytw: 3.80,
        couponFrequency: "半年",
        nextPayment: "2024-06-30",
        callable: false,
        puttable: false,
        buyExchangeRate: 1.0
      },
      riskBadges: ["AAA"]
    }
  ],
  structured: [
    {
      id: "1",
      issuer: "高盛",
      issuerLogo: "🏦",
      notional: 100000,
      valuation: 102.5,
      underlying: ["AAPL", "MSFT", "GOOGL"],
      coupon: 12,
      observation: "季觀察",
      strike: 90,
      ko: 105,
      ki: 65,
      nextObservation: "2024-02-20",
      daysToObservation: 3,
      barrierStatus: "正常",
      mtmGain: 2500,
      mtmGainPct: 2.5,
      details: {
        notional: 100000,
        issueDate: "2023-02-15",
        maturity: "2025-02-15",
        barrierType: "EKI",
        callDesign: "自動贖回",
        worstOfPrice: 95.2,
        distanceToKI: 8.5,
        distanceToKO: 2.1,
        cashFlows: [
          { date: "2023-08-15", type: "票息", amount: 1000 },
          { date: "2023-11-15", type: "票息", amount: 1000 }
        ]
      }
    }
  ]
};

import { useNavigation } from "@/contexts/NavigationContext";
import { useColorMode } from "@/contexts/ColorModeContext";

export function PortfolioEnhanced() {
  const isMobile = useIsMobile();
  const { savePageState, getPageState } = useNavigation();
  const { getStockColor, getStockColorClass } = useColorMode();
  // 從 NavigationContext 恢復頁籤狀態，或使用預設值
  const [activeSegment, setActiveSegment] = useState(() => {
    const savedState = getPageState('/portfolio');
    return savedState?.activeSegment || "overview";
  });

  // 當組件重新挂載時，恢復頁籤狀態
  useEffect(() => {
    const savedState = getPageState('/portfolio');
    if (savedState?.activeSegment && savedState.activeSegment !== activeSegment) {
      setActiveSegment(savedState.activeSegment);
    }
  }, [getPageState]);

  // 當頁籤改變時，保存狀態
  useEffect(() => {
    savePageState('/portfolio', { activeSegment });
  }, [activeSegment]);
  const [currency, setCurrency] = useState("USD");
  const [timeRange, setTimeRange] = useState("today");
  const [sortBy, setSortBy] = useState("marketValue");
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingStock, setEditingStock] = useState<{ symbol: string; shares: number; costPrice: number } | null>(null);
  const [showAddBondDialog, setShowAddBondDialog] = useState(false);
  const [editingBond, setEditingBond] = useState<any>(null);
  const [showAddStructuredNoteDialog, setShowAddStructuredNoteDialog] = useState(false);
  const [editingStructuredNote, setEditingStructuredNote] = useState<any>(null);
  
  // 在父組件中使用 usePortfolioStocks，然後傳遞給子組件
  const portfolioStocks = usePortfolioStocks();
  const { addStock } = portfolioStocks;
  
  // 使用 usePortfolioBonds hook
  const portfolioBonds = usePortfolioBonds();
  const { bonds, addBond, updateBond, removeBond, totalMarketValue: bondsTotalMarketValue, totalCost: bondsTotalCost, totalGain: bondsTotalGain } = portfolioBonds;

  // 使用 usePortfolioStructuredNotes hook
  const {
    structuredNotes,
    addStructuredNote,
    updateStructuredNote,
    deleteStructuredNote,
    totalCurrentValue: structuredNotesTotalValue,
    totalCost: structuredNotesTotalCost,
    totalProfitLoss: structuredNotesTotalGain,
  } = usePortfolioStructuredNotes();

  const handleAddStock = (symbol: string, shares: number, costPrice: number, date: string, fee: number) => {
    addStock(symbol, shares, costPrice, date, fee);
    setActiveSegment("stocks"); // 切換到股票標籤頁
  };

  const handleEditStock = (stock: { symbol: string; shares: number; costPrice: number }) => {
    setEditingStock(stock);
    setShowAddDialog(true);
  };

  const handleDialogClose = (open: boolean) => {
    setShowAddDialog(open);
    if (!open) {
      setEditingStock(null);
    }
  };

  // 債券相關處理函數
  const handleAddBond = (issuer: string, rating: string, isinCode: string, marketValue: number, cost: number, couponRate: number) => {
    if (editingBond) {
      updateBond(editingBond.id, issuer, rating, isinCode, marketValue, cost, couponRate);
    } else {
      addBond(issuer, rating, isinCode, marketValue, cost, couponRate);
    }
    setActiveSegment("bonds"); // 切換到債券標籤頁
  };

  const handleEditBond = (bond: any) => {
    setEditingBond(bond);
    setShowAddBondDialog(true);
  };

  const handleBondDialogClose = (open: boolean) => {
    setShowAddBondDialog(open);
    if (!open) {
      setEditingBond(null);
    }
  };

  const handleAddStructuredNote = (note: any) => {
    addStructuredNote(note);
    setShowAddStructuredNoteDialog(false);
  };

  const handleEditStructuredNote = (note: any) => {
    setEditingStructuredNote(note);
    setShowAddStructuredNoteDialog(true);
  };

  const handleStructuredNoteDialogClose = () => {
    setShowAddStructuredNoteDialog(false);
    setEditingStructuredNote(null);
  };

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatPercent = (percent: number) => {
    return `${percent >= 0 ? '+' : ''}${percent.toFixed(2)}%`;
  };

  const getPriceColor = (change: number) => {
    return change >= 0 ? colors.priceUp : colors.priceDown;
  };

  const getGainColor = (gain: number) => {
    // 使用 ColorModeContext 的 getStockColor 函數來根據用戶的顏色設定返回正確的顏色
    return getStockColor(gain >= 0);
  };

  // 頂部結構
  const Header = () => (
    <div className="bg-white px-4 py-3">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold" style={{ color: colors.primary }}>庫存</h1>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Search className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Filter className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );

  // 分段切換
  const SegmentTabs = () => (
    <div className="bg-white border-b border-gray-200 px-2 py-1">
      <div className="flex items-center justify-between">
        <div className="flex bg-gray-100 p-1 rounded-lg flex-1">
          {[
            { id: "overview", label: "總覽" },
            { id: "stocks", label: "股票" },
            { id: "bonds", label: "債券" },
            { id: "structured", label: "結構債" }
          ].map((segment) => (
            <button
              key={segment.id}
              onClick={() => setActiveSegment(segment.id)}
              className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
                activeSegment === segment.id
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {segment.label}
            </button>
          ))}
        </div>
        
        <Button 
          onClick={() => {
            if (activeSegment === "stocks") {
              setShowAddDialog(true);
            } else if (activeSegment === "bonds") {
              setShowAddBondDialog(true);
            } else if (activeSegment === "structured") {
              setShowAddStructuredNoteDialog(true);
            }
          }}
          disabled={activeSegment !== "stocks" && activeSegment !== "bonds" && activeSegment !== "structured"}
          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 text-xs flex items-center gap-1.5 flex-shrink-0 ml-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Plus className="h-3 w-3" />
          新增庫存
        </Button>
      </div>
    </div>
  );

  // 全域工具列 - 已移除幣別和區間選項
  const Toolbar = () => (
    <div className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          {/* 幣別和區間選項已移除 */}
        </div>
      </div>
    </div>
  );

  // 總覽卡片
  const OverviewCard = () => {
    // 計算股票總計
    const stocksTotal = portfolioStocks.totalMarketValue;
    const stocksCost = portfolioStocks.totalCostValue;
    const stocksGain = portfolioStocks.totalGain;
    
    // 計算債券總計（使用實際的 bonds 資料）
    const bondsTotal = bondsTotalMarketValue;
    const bondsCost = bondsTotalCost;
    const bondsGain = bondsTotalGain;
    
    // 計算結構債總計（使用實際的 structuredNotes 資料）
    const notesTotal = structuredNotesTotalValue;
    const notesCost = structuredNotesTotalCost;
    const notesGain = structuredNotesTotalGain;
    
    // 總計
    const totalMarketValue = stocksTotal + bondsTotal + notesTotal;
    const totalCostValue = stocksCost + bondsCost + notesCost;
    const totalGain = totalMarketValue - totalCostValue;
    const totalGainPercent = totalCostValue > 0 ? (totalGain / totalCostValue) * 100 : 0;
    
    // 資產配置比例
    const stocksPercent = totalMarketValue > 0 ? (stocksTotal / totalMarketValue) * 100 : 0;
    const bondsPercent = totalMarketValue > 0 ? (bondsTotal / totalMarketValue) * 100 : 0;
    const notesPercent = totalMarketValue > 0 ? (notesTotal / totalMarketValue) * 100 : 0;
    
    return (
      <div className="p-2 space-y-2">
        {/* 資產配置圓餅圖 */}
        <Card className="shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-bold">資產配置</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-center justify-center mb-2">
              <div className="w-32 h-32 relative">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#E5E7EB"
                    strokeWidth="8"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#3B82F6"
                    strokeWidth="8"
                    strokeDasharray={`${stocksPercent * 2.51} ${251 - stocksPercent * 2.51}`}
                    strokeDashoffset="0"
                    transform="rotate(-90 50 50)"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="8"
                    strokeDasharray={`${bondsPercent * 2.51} ${251 - bondsPercent * 2.51}`}
                    strokeDashoffset={`-${stocksPercent * 2.51}`}
                    transform="rotate(-90 50 50)"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#8B5CF6"
                    strokeWidth="8"
                    strokeDasharray={`${notesPercent * 2.51} ${251 - notesPercent * 2.51}`}
                    strokeDashoffset={`-${(stocksPercent + bondsPercent) * 2.51}`}
                    transform="rotate(-90 50 50)"
                  />
                </svg>
              </div>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded" style={{ backgroundColor: "#3B82F6" }}></div>
                <span className="text-xs">股票 <span className="text-xs">{stocksPercent.toFixed(0)}%</span></span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded" style={{ backgroundColor: "#10B981" }}></div>
                <span className="text-xs">債券 <span className="text-xs">{bondsPercent.toFixed(0)}%</span></span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded" style={{ backgroundColor: "#8B5CF6" }}></div>
                <span className="text-xs">結構債 <span className="text-xs">{notesPercent.toFixed(0)}%</span></span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 三張損益數值卡片 */}
        <div className="space-y-1">
          {/* 卡片1：總市值 */}
          <Card className="shadow-sm">
            <CardContent className="p-3">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">總市值</div>
                <div className="text-sm font-bold text-black">
                  {formatCurrency(totalMarketValue)}
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* 卡片2：總成本 */}
          <Card className="shadow-sm">
            <CardContent className="p-3">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">總成本</div>
                <div className="text-sm font-bold text-black">
                  {formatCurrency(totalCostValue)}
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* 卡片3：總損益 */}
          <Card className="shadow-sm">
            <CardContent className="p-3">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">總損益</div>
                <div className="text-sm font-bold" style={{ color: getGainColor(totalGain) }}>
                  {totalGain >= 0 ? '+' : ''}{formatCurrency(totalGain)} ({totalGainPercent >= 0 ? '+' : ''}{totalGainPercent.toFixed(2)}%)
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 註記 */}
        <div className="text-xs text-gray-500 text-center pt-1">
          最後更新: {new Date().toLocaleString('zh-TW')} | 幣別: USD | 估值來源: 實時
        </div>
      </div>
    );
  };

  // 股票列表
  const StocksList = () => {
    const { stocks } = mockPortfolioData;
    
    // 計算股票總計
    const stocksTotal = stocks.reduce((acc, stock) => ({
      currentValue: acc.currentValue + (stock.quantity * stock.currentPrice),
      totalCost: acc.totalCost + stock.batches.reduce((sum, batch) => sum + (batch.quantity * batch.cost), 0),
      totalGain: acc.totalGain + stock.unrealizedGain
    }), { currentValue: 0, totalCost: 0, totalGain: 0 });
    
    return (
      <div className="space-y-4">
         {/* 股票總計 */}
         <Card className="bg-blue-50 border-blue-200">
           <CardContent className="p-4">
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="text-center">
                <div className="text-gray-600 mb-1">總現值</div>
                <div className="font-bold text-lg" style={{ color: colors.primary }}>
                  {formatCurrency(stocksTotal.currentValue)}
                </div>
              </div>
              <div className="text-center">
                <div className="text-gray-600 mb-1">總成本</div>
                <div className="font-bold text-lg" style={{ color: colors.primary }}>
                  {formatCurrency(stocksTotal.totalCost)}
                </div>
              </div>
              <div className="text-center">
                <div className="text-gray-600 mb-1">總損益</div>
                <div className="font-bold text-lg" style={{ color: getGainColor(stocksTotal.totalGain) }}>
                  {formatCurrency(stocksTotal.totalGain)}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <div className="space-y-2">
        {stocks.map((stock) => {
          // 計算平均成本價
          const avgCost = stock.batches.reduce((sum, batch) => sum + batch.cost, 0) / stock.batches.length;
          
          return (
            <Card key={stock.id} className="border border-[#EAEAEA] rounded-lg">
              <CardContent className="p-3">
                {/* 上方摘要區 - 單列數據展示 */}
                <div className="flex items-center gap-2">
                  {/* 股票代號 */}
                  <div className="text-left flex-1">
                    <div className="font-bold text-sm text-black truncate" title={stock.symbol}>
                      {stock.symbol}
                    </div>
                    <div className="text-xs text-gray-600 truncate" title={stock.name}>
                      {stock.name}
                    </div>
                  </div>
                  
                  {/* 股數 */}
                  <div className="text-center w-16">
                    <div className="text-xs text-gray-600">股數</div>
                    <div className="text-sm font-bold text-black">
                      {stock.quantity.toLocaleString()}
                    </div>
                  </div>
                  
                  {/* 參考價 */}
                  <div className="text-center w-20">
                    <div className="text-xs text-gray-600">參考價</div>
                    <div className="text-sm font-bold text-black">
                      ${stock.currentPrice.toFixed(2)}
                    </div>
                  </div>
                  
                  {/* 成本均價 */}
                  <div className="text-center w-20">
                    <div className="text-xs text-gray-600">成本均</div>
                    <div className="text-sm font-bold text-black">
                      ${avgCost.toFixed(2)}
                    </div>
                  </div>
                  
                  {/* 損益 */}
                  <div className="text-center w-20">
                    <div className="text-xs text-gray-600">損益</div>
                    <div className="text-sm font-bold" style={{ color: getGainColor(stock.unrealizedGain) }}>
                      {stock.unrealizedGain >= 0 ? '+' : ''}{formatCurrency(stock.unrealizedGain)}
                    </div>
                    <div className="text-xs" style={{ color: getGainColor(stock.unrealizedGainPct) }}>
                      ({stock.unrealizedGainPct >= 0 ? '+' : ''}{formatPercent(stock.unrealizedGainPct)})
                    </div>
                  </div>
                  
                  {/* 展開按鈕 */}
                  <div className="w-8 flex justify-center">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toggleExpanded(stock.id)}
                      className="h-6 w-6 text-gray-600 hover:text-gray-800"
                    >
                      {expandedItems.has(stock.id) ? 
                        <ChevronDown className="h-4 w-4" /> : 
                        <ChevronRight className="h-4 w-4" />
                      }
                    </Button>
                  </div>
                </div>
              
                {/* 展開區 */}
                {expandedItems.has(stock.id) && (
                  <div className="mt-3 pt-3 border-t border-[#EAEAEA]">
                    <div className="space-y-4">
                      {/* 批次明細 */}
                      <div>
                        <h4 className="font-semibold mb-3 text-sm">批次明細</h4>
                        <div className="overflow-x-auto">
                          <table className="w-full text-[13px]">
                            <thead>
                              <tr className="border-b border-[#EAEAEA]">
                                <th className="text-left py-2 font-medium">買進日期</th>
                                <th className="text-right py-2 font-medium">數量</th>
                                <th className="text-right py-2 font-medium">成本</th>
                                <th className="text-right py-2 font-medium">手續費</th>
                                <th className="text-right py-2 font-medium">當前盈虧</th>
                              </tr>
                            </thead>
                            <tbody>
                              {stock.batches.map((batch, index) => (
                                <tr key={index} className="border-b border-[#EAEAEA]">
                                  <td className="py-2 text-left">{batch.date}</td>
                                  <td className="py-2 text-right">{batch.quantity.toLocaleString()}</td>
                                  <td className="py-2 text-right">${batch.cost.toFixed(2)}</td>
                                  <td className="py-2 text-right">${batch.fees.toFixed(2)}</td>
                                  <td className="py-2 text-right font-bold" style={{ color: getGainColor(batch.gain) }}>
                                    {batch.gain >= 0 ? '+' : ''}${Math.abs(batch.gain).toLocaleString()}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                      
                      {/* 預估股息 */}
                      <div>
                        <h4 className="font-semibold mb-3 text-sm">預估股息</h4>
                        <div className="overflow-x-auto">
                          <table className="w-full text-[13px]">
                            <thead>
                              <tr className="border-b border-[#EAEAEA]">
                                <th className="text-left py-2 font-medium w-1/4">宣告日</th>
                                <th className="text-left py-2 font-medium w-1/4">除息日</th>
                                <th className="text-right py-2 font-medium w-1/4">估計金額</th>
                                <th className="text-right py-2 font-medium w-1/4">單位股息</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className="border-b border-[#EAEAEA]">
                                <td className="py-2 text-left">{stock.dividend.next}</td>
                                <td className="py-2 text-left">{stock.dividend.exDate}</td>
                                <td className="py-2 text-right font-bold">${stock.dividend.amount.toFixed(2)}</td>
                                <td className="py-2 text-right">${stock.dividend.amount.toFixed(2)}</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
        </div>
      </div>
    );
  };

  // 債券列表
  const BondsList = () => {
    const { bonds } = mockPortfolioData;
    
    // 計算債券總計
    const bondsTotal = bonds.reduce((acc, bond) => ({
      currentValue: acc.currentValue + bond.marketValue,
      totalCost: acc.totalCost + (bond.faceValue * bond.details.buyPrice / 100),
      totalGain: acc.totalGain + bond.unrealizedGain
    }), { currentValue: 0, totalCost: 0, totalGain: 0 });
    
    return (
      <div className="space-y-4">
        {/* 債券總計 */}
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4">
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="text-center">
                <div className="text-gray-600 mb-1">總現值</div>
                <div className="font-bold text-lg" style={{ color: colors.primary }}>
                  {formatCurrency(bondsTotal.currentValue)}
                </div>
              </div>
              <div className="text-center">
                <div className="text-gray-600 mb-1">總成本</div>
                <div className="font-bold text-lg" style={{ color: colors.primary }}>
                  {formatCurrency(bondsTotal.totalCost)}
                </div>
              </div>
              <div className="text-center">
                <div className="text-gray-600 mb-1">總損益</div>
                <div className="font-bold text-lg" style={{ color: getGainColor(bondsTotal.totalGain) }}>
                  {formatCurrency(bondsTotal.totalGain)}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <div className="space-y-2">
        {bonds.map((bond) => {
          // 計算剩餘年限
          const maturityDate = new Date(bond.maturityDate);
          const today = new Date();
          const yearsToMaturity = ((maturityDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24 * 365)).toFixed(1);
          
          const isExpanded = expandedItems.has(`bond-${bond.id}`);
          
          return (
            <Card 
              key={bond.id} 
              className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow" 
              style={{ 
                borderRadius: '8px',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)'
              }}
            >
              <CardContent className="p-4">
                {/* 縮合態：兩行摘要 */}
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="space-y-2">
                      {/* 第一行 */}
                      <div className="flex items-center gap-2">
                        {/* 左側：發行人名稱 + 信評徽章 */}
                        <span className="font-bold text-gray-900" style={{ fontSize: '14px' }}>{bond.issuer}</span>
                        <Badge className="bg-green-500 text-white text-xs px-2 py-1 rounded-full flex-shrink-0">
                          {bond.creditRating}
                        </Badge>
                      </div>
                      
                      {/* 第二行 */}
                      <div className="flex items-center">
                        {/* 左側：ISIN */}
                        <div className="text-gray-500" style={{ fontSize: '12px' }}>
                          ISIN Code: {bond.isin || 'TW1234567890'}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* 右側：財務信息 + 收合按鈕 */}
                  <div className="flex items-center gap-4">
                    <div className="text-right space-y-1">
                      {/* 第一行：現值、損益 */}
                      <div className="flex items-center gap-4 text-sm">
                        <div className="font-bold text-gray-900">
                          現值 {formatCurrency(bond.marketValue)}
                        </div>
                        <div className="font-bold">
                          損益 <span style={{ color: getGainColor(bond.unrealizedGain) }}>
                            {bond.unrealizedGain >= 0 ? '+' : ''}{formatCurrency(bond.unrealizedGain)}
                          </span>
                        </div>
                      </div>
                      
                      {/* 第二行：票息、損益率 */}
                      <div className="flex items-center gap-4 text-sm">
                        <div className="text-gray-500">
                          票息 {bond.couponRate}%
                        </div>
                        <div className="text-gray-500" style={{ marginLeft: '0.75rem' }}>
                          損益率 <span style={{ color: getGainColor(bond.unrealizedGainPct) }}>
                            {bond.unrealizedGainPct >= 0 ? '+' : ''}{bond.unrealizedGainPct.toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {/* 收合按鈕 */}
                    <div className="flex-shrink-0">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleExpanded(`bond-${bond.id}`);
                        }}
                        className="text-gray-400 hover:text-gray-600 transition-colors p-1"
                      >
                        {isExpanded ? (
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                          </svg>
                        ) : (
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
                
                {/* 展開態：完整明細 */}
                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-500">到期日：</span>
                        <span className="text-gray-900">{bond.maturityDate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">殖利率(YTM)：</span>
                        <span className="text-gray-900">{bond.ytm}%</span>
                      </div>
                      
                      {bond.details.nextPayment && (
                        <div className="flex justify-between">
                          <span className="text-gray-500">下次付息日：</span>
                          <span className="text-gray-900">{bond.details.nextPayment}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-gray-500">幣別：</span>
                        <span className="text-gray-900">{bond.currency}</span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-gray-500">買進單價%：</span>
                        <span className="text-gray-900">{bond.details.buyPrice.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">預估賣出單價%：</span>
                        <span className="text-gray-900">{bond.details.sellPrice.toFixed(2)}</span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-gray-500">剩餘年限：</span>
                        <span className="text-gray-900">{yearsToMaturity} 年</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">已領利息：</span>
                        <span className="text-gray-900">
                          {bond.details.receivedInterest ? formatCurrency(bond.details.receivedInterest) : '-'}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
        </div>
      </div>
    );
  };

  // 結構債列表
  const StructuredList = () => {
    const { structured } = mockPortfolioData;
    
    // 計算結構債總計
    const structuredTotal = structured.reduce((acc, note) => ({
      currentValue: acc.currentValue + (note.notional * note.valuation / 100),
      totalCost: acc.totalCost + note.notional,
      totalGain: acc.totalGain + note.mtmGain
    }), { currentValue: 0, totalCost: 0, totalGain: 0 });
    
    return (
      <div className="space-y-4">
        {/* 結構債總計 */}
        <Card className="bg-purple-50 border-purple-200">
          <CardContent className="p-4">
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="text-center">
                <div className="text-gray-600 mb-1">總現值</div>
                <div className="font-bold text-lg" style={{ color: colors.primary }}>
                  {formatCurrency(structuredTotal.currentValue)}
                </div>
              </div>
              <div className="text-center">
                <div className="text-gray-600 mb-1">總成本</div>
                <div className="font-bold text-lg" style={{ color: colors.primary }}>
                  {formatCurrency(structuredTotal.totalCost)}
                </div>
              </div>
              <div className="text-center">
                <div className="text-gray-600 mb-1">總損益</div>
                <div className="font-bold text-lg" style={{ color: getGainColor(structuredTotal.totalGain) }}>
                  {formatCurrency(structuredTotal.totalGain)}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <div className="space-y-2">
        {structured.map((note) => (
          <Card key={note.id} className="border border-gray-200">
            <CardContent className="p-4">
              {/* 第一行：券商/發行人 | 現值 | 損益 */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="text-xl">{note.issuerLogo}</div>
                  <div className="font-bold text-lg" style={{ color: colors.primary }}>
                    {note.issuer} Note
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="font-bold text-sm" style={{ color: colors.primary }}>
                      {formatCurrency(note.notional * note.valuation / 100)}
                    </div>
                    <div className="text-sm text-gray-600">
                      Coupon {note.coupon}%
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold" style={{ color: getGainColor(note.mtmGain) }}>
                      {formatCurrency(note.mtmGain)}
                    </div>
                    <div className="text-sm" style={{ color: getGainColor(note.mtmGainPct) }}>
                      ({formatPercent(note.mtmGainPct)})
                    </div>
                  </div>
                </div>
              </div>
              
              {/* 第二行：標的 */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {note.underlying.map((ticker, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {ticker}
                      </Badge>
                    ))}
                    {note.underlying.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{note.underlying.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
              
              {/* 第三行：Strike/KO/KI、距離觀察日、障礙狀態、MTM損益 */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-sm">
                  <span>Strike/KO/KI: {note.strike}/{note.ko}/{note.ki}</span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => toggleExpanded(`structured-${note.id}`)}
                  className="ml-2"
                >
                  {expandedItems.has(`structured-${note.id}`) ? 
                    <ChevronDown className="h-4 w-4" /> : 
                    <ChevronRight className="h-4 w-4" />
                  }
                </Button>
              </div>
              
              {/* 展開區 */}
              {expandedItems.has(`structured-${note.id}`) && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="space-y-4">
                    <h4 className="font-semibold">條款與現況</h4>
                    
                    {/* 條款表 */}
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-gray-600">Notional</div>
                        <div>{formatCurrency(note.details.notional)}</div>
                      </div>
                      <div>
                        <div className="text-gray-600">Issue Date</div>
                        <div>{note.details.issueDate}</div>
                      </div>
                      <div>
                        <div className="text-gray-600">Maturity</div>
                        <div>{note.details.maturity}</div>
                      </div>
                      <div>
                        <div className="text-gray-600">Barrier Type</div>
                        <div>{note.details.barrierType}</div>
                      </div>
                      <div>
                        <div className="text-gray-600">Call 設計</div>
                        <div>{note.details.callDesign}</div>
                      </div>
                      <div>
                        <div className="text-gray-600">Worst-of 標的即時價</div>
                        <div>{note.details.worstOfPrice}%</div>
                      </div>
                      <div>
                        <div className="text-gray-600">距 KI%</div>
                        <div>{note.details.distanceToKI}%</div>
                      </div>
                      <div>
                        <div className="text-gray-600">距 KO%</div>
                        <div>{note.details.distanceToKO}%</div>
                      </div>
                    </div>
                    
                    {/* 配息紀錄 */}
                    <div>
                      <h5 className="font-medium mb-2">配息紀錄</h5>
                      <div className="space-y-2">
                        {note.details.cashFlows.map((flow, index) => (
                          <div key={index} className="flex justify-between text-sm">
                            <span>{flow.date} - {flow.type}</span>
                            <span>{formatCurrency(flow.amount)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <SegmentTabs />
        
        <div className="p-2">
          {activeSegment === "overview" && <OverviewCard />}
          {activeSegment === "stocks" && <PortfolioStocksList onEditStock={handleEditStock} portfolioStocks={portfolioStocks} />}
          {activeSegment === "bonds" && (
            <div className="space-y-4">
              {/* 債券總計卡片 */}
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-gray-600 mb-1 text-sm">總現值</div>
                    <div className="font-bold text-lg" style={{ color: colors.primary }}>
                      {formatCurrency(bondsTotalMarketValue)}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-gray-600 mb-1 text-sm">總成本</div>
                    <div className="font-bold text-lg" style={{ color: colors.primary }}>
                      {formatCurrency(bondsTotalCost)}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-gray-600 mb-1 text-sm">總損益</div>
                    <div className="font-bold text-lg" style={{ color: getGainColor(bondsTotalGain) }}>
                      {formatCurrency(bondsTotalGain)}
                    </div>
                  </div>
                </div>
              </div>
              {/* 債券列表 */}
              <PortfolioBondsList 
                bonds={bonds} 
                onEdit={handleEditBond} 
                onDelete={removeBond} 
              />
            </div>
          )}
          {activeSegment === "structured" && (
            <div>
              {/* 總計卡片 */}
              <Card className="bg-blue-50 border-blue-200 mb-4">
                <CardContent className="p-4">
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div className="text-center">
                      <div className="text-gray-600 mb-1">總現值</div>
                      <div className="font-bold text-lg">
                        ${structuredNotesTotalValue.toLocaleString()}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-gray-600 mb-1">總成本</div>
                      <div className="font-bold text-lg">
                        ${structuredNotesTotalCost.toLocaleString()}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-gray-600 mb-1">總損益</div>
                      <div className={`font-bold text-lg ${getStockColorClass(structuredNotesTotalGain >= 0)}`}>
                        ${structuredNotesTotalGain >= 0 ? '+' : ''}{structuredNotesTotalGain.toLocaleString()}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <PortfolioStructuredNotesList
                structuredNotes={structuredNotes}
                onEdit={handleEditStructuredNote}
                onDelete={deleteStructuredNote}
              />
            </div>
          )}
        </div>
      </div>
      
      {/* 新增/編輯股票對話框 */}
      <AddStockDialog
        open={showAddDialog}
        onOpenChange={handleDialogClose}
        onAdd={handleAddStock}
        editingStock={editingStock}
      />
      
      {/* 新增/編輯債券對話框 */}
      <AddBondDialog
        open={showAddBondDialog}
        onOpenChange={handleBondDialogClose}
        onSubmit={handleAddBond}
        editingBond={editingBond}
      />
      
      {/* 新增/編輯結構債對話框 */}
      <AddStructuredNoteDialog
        open={showAddStructuredNoteDialog}
        onClose={handleStructuredNoteDialogClose}
        onAdd={handleAddStructuredNote}
        onUpdate={updateStructuredNote}
        editingNote={editingStructuredNote}
      />
    </>
  );
}
