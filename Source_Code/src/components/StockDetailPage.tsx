import { useState, useMemo } from 'react';
import { ArrowLeft, Plus, TrendingUp, TrendingDown, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import { useMobile } from '@/hooks/use-mobile';
import { useNavigate } from 'react-router-dom';
import { useNavigation } from '@/contexts/NavigationContext';
import MonthlyStatsContent from '@/components/MonthlyStatsContent';
import AnalystOpinionContent from '@/components/AnalystOpinionContent';
import FinancialInfoContent from '@/components/FinancialInfoContent';
import FinancialReportContent from '@/components/FinancialReportContent';
import BasicInfoContent from '@/components/BasicInfoContent';
import DividendContent from '@/components/DividendContent';
import RiverChartContent from '@/components/RiverChartContent';
import StockNewsContent from '@/components/StockNewsContent';
import StockCalendarContent from '@/components/StockCalendarContent';
import FiveForcesTab from '@/components/FiveForcesTab';
import StockETFContent from '@/components/StockETFContent';
import StockInstitutionalContent from '@/components/StockInstitutionalContent';
import CompanyDescriptionModal from '@/components/CompanyDescriptionModal';
import { TradingViewChart } from '@/components/TradingViewChart';
import { useStockDetail, useKeyMetrics } from '@/hooks/useStockDetail';
import { useWatchlist } from '@/hooks/useWatchlist';
import { SelectWatchlistGroupDialog } from '@/components/SelectWatchlistGroupDialog';
import { useColorMode } from '@/contexts/ColorModeContext';

interface StockDetailPageProps {
  symbol?: string;
}

export const StockDetailPage: React.FC<StockDetailPageProps> = ({ 
  symbol = "AAPL"
}) => {
  const [activeTab, setActiveTab] = useState("chart");
  const [timeFrame, setTimeFrame] = useState("all-day");
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [showGroupDialog, setShowGroupDialog] = useState(false);
  const { toast } = useToast();
  const isMobile = useMobile();
  const navigate = useNavigate();
  const { navigationState } = useNavigation();
  const { stocks, addStock, deleteStock } = useWatchlist();
  const { getColorClass } = useColorMode();
  
  // 檢查股票是否在任何群組的自選股中
  const isWatched = stocks.some(stock => stock.symbol === symbol);
  
  // 使用 FMP API 取得股票詳情
  const { data: stockDetail, isLoading, isError } = useStockDetail(symbol);
  
  // 使用 FMP API 取得關鍵財務指標
  const { data: keyMetrics } = useKeyMetrics(symbol);

  const handleBack = () => {
    // 優先使用儲存的來源頁面
    if (navigationState?.from) {
      // 移除 basename 前綴（如果存在）
      const basename = '/US_Stock';
      const from = navigationState.from.startsWith(basename) 
        ? navigationState.from.substring(basename.length) || '/'
        : navigationState.from;
      navigate(from);
    } else {
      // 否則直接導航到首頁（相對於 basename）
      navigate('/');
    }
  };

  // 載入中或錯誤時的預設資料
  const defaultData = {
    symbol: symbol,
    name: "Loading...",
    price: 0,
    change: 0,
    changePercent: 0,
    isUp: true,
    volume: 0,
    avgVolume: 0,
    marketCap: "--",
    pe: "--",
    eps: 0,
    week52High: "--",
    week52Low: "--",
    dayLow: 0,
    dayHigh: 0,
    yearHigh: 0,
    yearLow: 0,
    exchange: "--",
    industry: "--",
    description: "--",
    updateTime: "--",
    turnoverRate: 0
  };
  
  // 使用真實資料或預設資料
  const stockData = stockDetail || defaultData;
  
  // 使用 useMemo 穩定 exchange 值，避免不必要的重新渲染
  // 必須在所有條件判斷之前調用（React Hooks 規則）
  const stableExchange = useMemo(() => {
    return stockData.exchange && stockData.exchange !== "--" ? stockData.exchange : undefined;
  }, [stockData.exchange]);
  
  // 載入狀態
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="text-lg font-medium text-gray-900 mb-2">載入中...</div>
          <div className="text-sm text-gray-500">正在取得 {symbol} 的資料</div>
        </div>
      </div>
    );
  }
  
  // 錯誤狀態
  if (isError || !stockDetail) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="text-lg font-medium text-red-600 mb-2">無法載入資料</div>
          <div className="text-sm text-gray-500 mb-4">無法取得 {symbol} 的資料，請稍後再試</div>
          <Button onClick={() => navigate('/')}>返回首頁</Button>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: "chart", label: "走勢" },
    { id: "basic", label: "基本資料" },
    { id: "financial", label: "財報" },
    { id: "seasonal", label: "季節性" },
    { id: "analyst", label: "分析師" },
    { id: "fiveforces", label: "五力" },
    { id: "etf", label: "概念股" },
    { id: "news", label: "新聞" }
  ];

  const timeFrames = [
    { id: "intraday", label: "盤中" },
    { id: "all-day", label: "全日" },
    { id: "pre-market", label: "盤前" },
    { id: "after-hours", label: "盤後" }
  ];

  const handleAddToWatchlist = () => {
    if (isWatched) {
      // 從所有群組中移除
      const stockInGroups = stocks.filter(s => s.symbol === symbol);
      stockInGroups.forEach(s => deleteStock(symbol, s.group));
      toast({
        title: "已從追蹤清單移除",
        description: `${stockData.symbol} ${stockData.name}`
      });
    } else {
      // 彈出群組選擇對話框
      setShowGroupDialog(true);
    }
  };

  const handleSelectGroup = async (groupId: number) => {
    const success = await addStock(symbol, groupId);
    if (success) {
      const groupNames = ["群組一", "群組二", "群組三", "群組四", "群組五"];
      toast({
        title: "已加入追蹤清單",
        description: `${stockData.symbol} ${stockData.name} 已加入${groupNames[groupId - 1]}`
      });
    }
  };

  const InfoCard = ({ title, value, className = "" }: { title: string; value: string; className?: string }) => (
    <div className="space-y-1">
      <p className="text-sm text-muted-foreground">{title}</p>
      <p className={`font-medium ${className}`}>{value}</p>
    </div>
  );

  const PriceChart = () => (
    <div className="bg-white p-4">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">走勢圖</h3>
      <TradingViewChart 
        symbol={symbol}
        exchange={stableExchange} // 使用穩定的 exchange 值
        theme="light" 
        interval="D" 
        height={400}
      />
    </div>
  );

  if (isMobile) {
    return (
      <>
        <SelectWatchlistGroupDialog
          isOpen={showGroupDialog}
          onClose={() => setShowGroupDialog(false)}
          onSelectGroup={handleSelectGroup}
          stockSymbol={stockData.symbol}
          stockName={stockData.name}
        />
        <CompanyDescriptionModal
          isOpen={showFullDescription}
          onClose={() => setShowFullDescription(false)}
          companyName={stockData.companyNameCn}
          description={stockData.description}
          industry={stockData.industry}
        />
        <div className="min-h-screen bg-background w-full max-w-full overflow-x-hidden">
        {/* Header - 與首頁 TopBar 大小一致 - 固定在頂部 */}
        <div className="h-[50px] border-b border-gray-200 bg-white flex items-center justify-between px-3 fixed top-0 left-0 right-0 z-50 w-full max-w-full">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={handleBack}
            className="text-gray-600 hover:bg-gray-100 flex-shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          
          <div className="flex-1 text-center">
            <h1 className="font-bold text-gray-900 text-sm leading-tight">{stockData.symbol}</h1>
            <p className="text-xs text-gray-500 leading-tight">{stockData.name}</p>
          </div>
          
          <div className="flex items-center gap-1 flex-shrink-0">
            <Button 
              size="icon" 
              onClick={() => navigate('/search')}
              variant="ghost"
              className="text-gray-600 hover:bg-gray-100"
            >
              <Search className="h-4 w-4" />
            </Button>
            <Button 
              size="sm"
              onClick={handleAddToWatchlist}
              className={isWatched ? "bg-blue-100 text-blue-600 hover:bg-blue-200 text-xs px-2 h-7" : "bg-blue-500 text-white hover:bg-blue-600 text-xs px-2 h-7 flex items-center gap-1"}
            >
              {!isWatched && <Plus className="h-3 w-3" />}
              {isWatched ? "已追蹤" : "追蹤"}
            </Button>
          </div>
        </div>

        {/* Price Info - 根據參考圖片重新設計 */}
        <div className="px-4 pt-3 pb-2 bg-white mt-[50px] w-full max-w-full">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-baseline gap-2 mb-1">
                <span className={`text-4xl font-bold ${getColorClass(stockData.changePercent)}`}>
                  {stockData.price}
                </span>
                <span className={`text-lg font-medium ${getColorClass(stockData.changePercent)}`}>
                  {stockData.changePercent >= 0 ? '+' : ''}{stockData.changePercent.toFixed(2)}%
                </span>
              </div>
              <p className="text-sm text-gray-500">美國時間今日</p>
            </div>
            <div className="text-right text-sm text-gray-600 space-y-1">
              <div>成交量: {stockData.volume.toLocaleString()}</div>
              <div>換手率: {stockData.turnoverRate ? `${stockData.turnoverRate.toFixed(2)}%` : '--'}</div>
            </div>
          </div>
          </div>

        {/* 快訊搜尋欄 */}
        <div className="px-4 pb-2 bg-white border-b border-gray-200">
          <div className="flex items-center bg-gray-100 rounded-md px-2 py-0.5">
            <div className="text-gray-400 mr-1.5 text-sm">🔍</div>
            <span className="text-gray-500 text-xs">快訊:.....</span>
          </div>
        </div>

        {/* 主要標籤頁 - 根據參考圖片設計 */}
        <div className="bg-white border-b border-gray-200">
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex px-4 py-2 gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 text-sm font-medium whitespace-nowrap rounded-md transition-colors ${
                    activeTab === tab.id
                      ? 'bg-gray-900 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>


        {/* Content */}
        <div className="bg-white w-full max-w-full overflow-x-hidden">
          {activeTab === "chart" && (
            <>
              <PriceChart />
              
              {/* 個股資訊表格 - 與電腦版保持一致 */}
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">個股資訊</h3>
                <div className="space-y-0">
                  {/* 成交量 */}
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-gray-700">成交量</span>
                    <span className="text-gray-900 font-medium">
                      {stockData.volume?.toLocaleString() || '--'}
                    </span>
                  </div>
                  
                  {/* 成交額 */}
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-gray-700">成交額</span>
                    <span className="text-gray-900 font-medium">
                      {stockData.volume && stockData.price 
                        ? `$${(stockData.volume * stockData.price / 1000000000).toFixed(2)}B`
                        : '--'}
                    </span>
                  </div>
                  
                  {/* 換手率 */}
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-gray-700">換手率</span>
                    <span className="text-gray-900 font-medium">
                      {stockData.turnoverRate 
                        ? `${stockData.turnoverRate.toFixed(2)}%`
                        : '--'}
                    </span>
                  </div>
                  
                  {/* 52週最高 */}
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-gray-700">52週最高</span>
                    <span className="text-gray-900 font-medium">${stockData.week52High || '--'}</span>
                  </div>
                  
                  {/* 52週最低 */}
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-gray-700">52週最低</span>
                    <span className="text-gray-900 font-medium">${stockData.week52Low || '--'}</span>
                  </div>
                  
                  {/* 本益比（未來一年估） */}
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-gray-700">本益比（未來一年估）</span>
                    <span className="text-primary font-medium">{stockData.pe || '--'}</span>
                  </div>
                  
                  {/* 市淨率 */}
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-gray-700">市淨率</span>
                    <span className="text-primary font-medium">
                      {keyMetrics?.pbRatio 
                        ? keyMetrics.pbRatio.toFixed(2)
                        : '--'}
                    </span>
                  </div>
                  
                  {/* 股息（過去四季度） */}
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-gray-700">股息（過去四季度）</span>
                    <span className="text-gray-900 font-medium">
                      {stockData.lastDiv 
                        ? `$${stockData.lastDiv.toFixed(2)}`
                        : '--'}
                    </span>
                  </div>
                  
                  {/* 股息率（過去四季度） */}
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-gray-700">股息率（過去四季度）</span>
                    <span className="text-primary font-medium">
                      {keyMetrics?.dividendYield 
                        ? `${(keyMetrics.dividendYield * 100).toFixed(2)}%`
                        : '--'}
                    </span>
                  </div>
                  
                  {/* 總市值 */}
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-gray-700">總市值</span>
                    <span className="text-primary font-bold">{stockData.marketCap || '--'}</span>
                  </div>
                  
                  {/* 在外流通股數 */}
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-gray-700">在外流通股數</span>
                    <span className="text-gray-900 font-medium">
                      {stockData.sharesOutstanding 
                        ? stockData.sharesOutstanding.toLocaleString()
                        : '--'}
                    </span>
                  </div>
                  
                  {/* 放空比例 */}
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-gray-700">放空比例</span>
                    <span className="text-gray-900 font-medium">{/* FMP API 不提供,留空白 */}</span>
                  </div>
                  
                  {/* 上市日期 */}
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-gray-700">上市日期</span>
                    <span className="text-gray-900 font-medium">{stockData.ipoDate || '--'}</span>
                  </div>
                  
                  {/* 產業分類 */}
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-gray-700">產業分類</span>
                    <span className="text-gray-900 font-medium">{stockData.industry || '--'}</span>
                  </div>
                  
                  {/* 經營項目 */}
                  <div className="py-3">
                    <div className="text-gray-700 mb-2">經營項目</div>
                    <div className="text-gray-900 text-sm leading-relaxed">{stockData.description || '--'}</div>
                  </div>
                </div>
              </div>

            </>
          )}
          
          {activeTab === "basic" && stockDetail && (
            <BasicInfoContent 
              stockDetail={stockDetail}
            />
          )}
          
          {activeTab === "financial" && (
            <FinancialReportContent symbol={symbol} />
          )}
          
          {activeTab === "seasonal" && (
            <MonthlyStatsContent symbol={symbol} />
          )}
          
          {activeTab === "analyst" && (
            <AnalystOpinionContent symbol={symbol} />
          )}
          
          {activeTab === "fiveforces" && (
            <FiveForcesTab symbol={symbol} />
          )}
          
          {activeTab === "etf" && (
            <StockETFContent symbol={symbol} />
          )}
          
          {activeTab === "news" && (
            <StockNewsContent symbol={symbol} />
          )}
          
        </div>
      </div>
      </>
    );
  }

  // Web Version
  return (
    <>
      <SelectWatchlistGroupDialog
        isOpen={showGroupDialog}
        onClose={() => setShowGroupDialog(false)}
        onSelectGroup={handleSelectGroup}
        stockSymbol={stockData.symbol}
        stockName={stockData.name}
      />
      <CompanyDescriptionModal
        isOpen={showFullDescription}
        onClose={() => setShowFullDescription(false)}
        companyName={stockData.companyNameCn}
        description={stockData.description}
        industry={stockData.industry}
      />
      <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-border bg-background">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={handleBack}
            className="text-primary hover:bg-primary/10"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">{stockData.symbol}</h1>
            <p className="text-muted-foreground">{stockData.name}</p>
          </div>
        </div>
        <Button 
          onClick={handleAddToWatchlist}
          className={isWatched ? "bg-blue-100 text-blue-600 hover:bg-blue-200" : "bg-blue-500 text-white hover:bg-blue-600"}
        >
          {!isWatched && <Plus className="h-4 w-4 mr-2" />}
          {isWatched ? '已追蹤' : '追蹤'}
        </Button>
      </div>

      {/* Price Section */}
      <div className="p-6 space-y-4">
        <div className="flex items-baseline gap-3">
          <span className={`text-4xl font-bold ${getColorClass(stockData.changePercent)}`}>
            ${stockData.price}
          </span>
          <span className={`text-xl font-medium ${getColorClass(stockData.changePercent)}`}>
            {stockData.changePercent >= 0 ? '+' : ''}{stockData.changePercent.toFixed(2)}%
          </span>
          <span className={`text-base font-medium ${getColorClass(stockData.change)}`}>
            {stockData.change >= 0 ? '+' : ''}{stockData.change.toFixed(2)}
          </span>
        </div>
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <span>成交量 <span className="text-primary font-medium">{stockData.volume}</span></span>
          <span>成交額 <span className="text-primary font-medium">{stockData.turnover}</span></span>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <div className="border-b border-border px-6">
          <TabsList className="grid grid-cols-8 w-full h-12 bg-transparent p-0">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground border-b-2 border-transparent data-[state=active]:border-primary rounded-none"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>


        <div className="flex-1 px-6 pb-6">
          <TabsContent value="chart" className="m-0 space-y-6">
            <PriceChart />
            
            {/* Stock Info Table */}
            <Card>
              <CardHeader>
                <CardTitle>個股資訊</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="w-1/3">項目</TableHead>
                      <TableHead className="w-1/3">數值</TableHead>
                      <TableHead className="w-1/3">項目</TableHead>
                      <TableHead>數值</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">成交量</TableCell>
                      <TableCell>{stockData.volume?.toLocaleString() || '--'}</TableCell>
                      <TableCell className="font-medium">成交額</TableCell>
                      <TableCell>
                        {stockData.volume && stockData.price 
                          ? `$${(stockData.volume * stockData.price / 1000000000).toFixed(2)}B`
                          : '--'}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">換手率</TableCell>
                      <TableCell>
                        {stockData.turnoverRate 
                          ? `${stockData.turnoverRate.toFixed(2)}%`
                          : '--'}
                      </TableCell>
                      <TableCell className="font-medium">52週最高</TableCell>
                      <TableCell>${stockData.week52High || '--'}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">52週最低</TableCell>
                      <TableCell>${stockData.week52Low || '--'}</TableCell>
                      <TableCell className="font-medium">本益比（未來一年估）</TableCell>
                      <TableCell className="text-primary font-medium">
                        {stockData.pe || '--'}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">市淪率</TableCell>
                      <TableCell className="text-primary font-medium">
                        {keyMetrics?.pbRatio 
                          ? keyMetrics.pbRatio.toFixed(2)
                          : '--'}
                      </TableCell>
                      <TableCell className="font-medium">股息（過去四季度）</TableCell>
                      <TableCell>
                        {stockData.lastDiv 
                          ? `$${stockData.lastDiv.toFixed(2)}`
                          : '--'}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">股息率（過去四季度）</TableCell>
                      <TableCell className="text-primary font-medium">
                        {keyMetrics?.dividendYield 
                          ? `${(keyMetrics.dividendYield * 100).toFixed(2)}%`
                          : '--'}
                      </TableCell>
                      <TableCell className="font-medium">總市值</TableCell>
                      <TableCell className="text-primary font-bold">{stockData.marketCap || '--'}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">在外流通股數</TableCell>
                      <TableCell>
                        {stockData.sharesOutstanding 
                          ? stockData.sharesOutstanding.toLocaleString()
                          : '--'}
                      </TableCell>
                      <TableCell className="font-medium">放空比例</TableCell>
                      <TableCell>{/* FMP API 不提供,留空白 */}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">公司名稱</TableCell>
                      <TableCell>{stockData.name || '--'}</TableCell>
                      <TableCell className="font-medium">成立日期</TableCell>
                      <TableCell>{/* FMP API 不提供,留空白 */}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">上市日期</TableCell>
                      <TableCell>{stockData.ipoDate || '--'}</TableCell>
                      <TableCell className="font-medium">產業分類</TableCell>
                      <TableCell>{stockData.industry}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">經營項目</TableCell>
                      <TableCell colSpan={3}>{stockData.description}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="basic" className="m-0">
            <BasicInfoContent stockDetail={stockDetail} />
          </TabsContent>

          <TabsContent value="financial" className="m-0">
            <FinancialReportContent symbol={symbol} />
          </TabsContent>

          <TabsContent value="seasonal" className="m-0">
            <MonthlyStatsContent symbol={symbol} />
          </TabsContent>

          <TabsContent value="analyst" className="m-0">
            <AnalystOpinionContent symbol={symbol} />
          </TabsContent>

          <TabsContent value="fiveforces" className="m-0">
            <FiveForcesTab symbol={symbol} />
          </TabsContent>

          <TabsContent value="etf" className="m-0">
            <StockETFContent symbol={symbol} />
          </TabsContent>

          <TabsContent value="news" className="m-0">
            <StockNewsContent symbol={symbol} />
          </TabsContent>
        </div>
      </Tabs>
    </div>
    </>
  );
};

export default StockDetailPage;