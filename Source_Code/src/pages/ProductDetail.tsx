import { useParams, useNavigate } from "react-router-dom";
import { AppSidebar } from "@/components/AppSidebar";
import { TopBar } from "@/components/TopBar";
import { BottomNavigation } from "@/components/BottomNavigation";
import { useIsMobile } from "@/hooks/use-mobile";
import { SidebarInset } from "@/components/ui/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  ArrowLeft, 
  TrendingUp, 
  Shield, 
  Calendar, 
  DollarSign, 
  User, 
  Phone, 
  Mail,
  Building2,
  AlertTriangle,
  FileText,
  CheckCircle2
} from "lucide-react";

// 產品數據（與 AdvisorRecommendations 相同）
const productsData: { [key: string]: any } = {
  "1": {
    id: "1",
    type: "結構債",
    name: "高盛 EKI 自動贖回債券",
    issuer: "高盛",
    description: "連結 AAPL、MSFT、GOOGL 三檔美股，季配息 12% 年化收益",
    fullDescription: "本產品為歐式障礙型結構債券，連結三檔美國科技巨頭股票（蘋果、微軟、谷歌），提供季度配息機制。當標的股票價格達到初始價格的105%時，將自動贖回本金並支付已累計利息。若未達自動贖回條件但標的股票均未觸及65%敲入障礙，則持續配息至到期並返還本金。",
    features: ["保本設計", "季配息", "自動贖回", "歐式敲入", "三檔連結"],
    returnRate: "12%",
    riskLevel: "中等",
    minInvestment: "$100,000",
    maturity: "2年",
    highlights: ["熱門推薦", "限時優惠"],
    advisor: {
      name: "王大明",
      company: "玉山銀行",
      title: "資深理財專員",
      phone: "02-2182-1313",
      email: "wang.daming@esunbank.com"
    },
    details: {
      issueDate: "2024-01-15",
      maturityDate: "2026-01-15",
      couponRate: "季配息 3%",
      underlyingAssets: ["AAPL (蘋果)", "MSFT (微軟)", "GOOGL (谷歌)"],
      knockInBarrier: "65%",
      knockOutBarrier: "105%",
      observationFrequency: "季度觀察",
      currency: "USD",
      creditRating: "A+",
      minimumPurchase: "$100,000",
      purchaseMultiple: "$10,000"
    },
    risks: [
      "市場風險：連結標的股票價格波動可能影響投資收益",
      "信用風險：債券發行人信用狀況變化可能影響本息償還",
      "流動性風險：提前贖回可能面臨市場價格折損",
      "匯率風險：若以非美元計價，可能產生匯兌損益",
      "利率風險：市場利率變動可能影響債券價值"
    ],
    advantages: [
      "定期配息：每季配息3%，年化收益達12%",
      "自動贖回：股價達105%自動贖回，鎖定獲利",
      "保本設計：未觸及敲入障礙可保本",
      "多元分散：連結三檔優質科技股",
      "專業管理：高盛集團發行，信評A+"
    ]
  },
  "2": {
    id: "2",
    type: "債券",
    name: "美國政府公債 2030",
    issuer: "美國財政部",
    description: "AAA 最高信評，穩定收益，半年付息",
    fullDescription: "美國政府發行的長期公債，享有最高信用評等AAA，由美國政府全額擔保，提供穩定的固定收益。本債券採半年付息方式，到期返還面額，是追求穩健收益投資人的首選。",
    features: ["AAA信評", "政府擔保", "半年付息", "固定收益", "流動性佳"],
    returnRate: "3.5%",
    riskLevel: "低風險",
    minInvestment: "$50,000",
    maturity: "6年",
    highlights: ["穩健首選"],
    advisor: {
      name: "李美玲",
      company: "國泰世華銀行",
      title: "財富管理顧問",
      phone: "02-2383-1000",
      email: "li.meiling@cathaybank.com"
    },
    details: {
      issueDate: "2024-02-01",
      maturityDate: "2030-02-01",
      couponRate: "半年付息 1.75%",
      underlyingAssets: ["美國政府全額擔保"],
      observationFrequency: "半年付息",
      currency: "USD",
      creditRating: "AAA",
      minimumPurchase: "$50,000",
      purchaseMultiple: "$1,000"
    },
    risks: [
      "利率風險：市場利率上升時債券價格下跌",
      "通膨風險：通貨膨脹可能侵蝕實質報酬",
      "匯率風險：非美元投資人面臨匯兌風險",
      "再投資風險：到期後可能面臨較低利率環境"
    ],
    advantages: [
      "最高信評：AAA評等，美國政府全額擔保",
      "穩定收益：固定利率3.5%年化報酬",
      "定期配息：每半年配息一次",
      "流動性高：全球最大債券市場，易於交易",
      "避險功能：市場動盪時的安全避風港"
    ]
  },
  "3": {
    id: "3",
    type: "結構債",
    name: "瑞銀 雪球型債券",
    issuer: "瑞銀集團",
    description: "連結台積電、輝達，向下敲入保護，高收益潛力",
    fullDescription: "瑞銀集團發行的雪球型結構債券，連結台積電與輝達兩檔半導體龍頭股票。採用向下敲入保護機制，提供月配息15%年化收益。當標的股票價格維持在敲入障礙之上，投資人可持續獲得高額配息。",
    features: ["KI保護", "月配息", "提前贖回", "雪球結構", "AI概念"],
    returnRate: "15%",
    riskLevel: "中高",
    minInvestment: "$200,000",
    maturity: "3年",
    highlights: ["高收益", "新品上架"],
    advisor: {
      name: "張志偉",
      company: "中國信託銀行",
      title: "投資理財專員",
      phone: "02-3327-7777",
      email: "zhang.zhiwei@ctbcbank.com"
    },
    details: {
      issueDate: "2024-03-01",
      maturityDate: "2027-03-01",
      couponRate: "月配息 1.25%",
      underlyingAssets: ["TSM (台積電)", "NVDA (輝達)"],
      knockInBarrier: "60%",
      knockOutBarrier: "100%",
      observationFrequency: "月度觀察",
      currency: "USD",
      creditRating: "A",
      minimumPurchase: "$200,000",
      purchaseMultiple: "$20,000"
    },
    risks: [
      "市場風險：半導體產業波動較大",
      "敲入風險：標的股票跌破60%將影響本金",
      "信用風險：發行機構信用變化風險",
      "流動性風險：提前贖回價格不確定",
      "產業風險：科技產業景氣循環影響"
    ],
    advantages: [
      "高收益率：年化收益達15%",
      "月配息：每月固定現金流",
      "優質標的：連結半導體龍頭企業",
      "雪球結構：累積報酬潛力大",
      "AI題材：搭上人工智慧熱潮"
    ]
  }
};

export default function ProductDetail() {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const isMobile = useIsMobile();

  const product = productId ? productsData[productId] : null;

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4">產品不存在</h2>
          <Button onClick={() => navigate("/financial-center")}>
            返回理財中心
          </Button>
        </div>
      </div>
    );
  }

  const riskColors: { [key: string]: string } = {
    "低風險": "bg-green-100 text-green-800",
    "中等": "bg-yellow-100 text-yellow-800",
    "中高": "bg-orange-100 text-orange-800",
    "高風險": "bg-red-100 text-red-800"
  };

  const content = (
    <div className="space-y-6">
      {/* 返回按鈕 */}
      <Button
        variant="ghost"
        onClick={() => navigate("/financial-center")}
        className="gap-2"
      >
        <ArrowLeft className="h-4 w-4" />
        返回理財中心
      </Button>

      {/* 產品標題卡片 */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between mb-4">
            <div className="space-y-2">
              <div className="flex gap-2">
                <Badge className="bg-blue-500 text-white">
                  {product.type}
                </Badge>
                <Badge className={riskColors[product.riskLevel]}>
                  {product.riskLevel}
                </Badge>
                {product.highlights.map((highlight: string, idx: number) => (
                  <Badge key={idx} variant="outline" className="border-[#0097DC] text-[#0097DC]">
                    {highlight}
                  </Badge>
                ))}
              </div>
              <CardTitle className="text-3xl font-bold text-[#1A1A1A]">
                {product.name}
              </CardTitle>
              <p className="text-[#666666]">{product.issuer}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-[#666666] mb-1">預期年化收益</p>
              <p className="text-4xl font-bold text-[#0097DC]">{product.returnRate}</p>
            </div>
          </div>
          
          <p className="text-[#666666] leading-relaxed">{product.fullDescription}</p>
        </CardHeader>
      </Card>

      {/* 產品特色 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-[#0097DC]" />
            產品特色
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {product.features.map((feature: string, idx: number) => (
              <div key={idx} className="flex items-center gap-2 p-3 bg-[#F3F4F6] rounded-lg">
                <CheckCircle2 className="h-4 w-4 text-[#0097DC] flex-shrink-0" />
                <span className="text-sm font-medium text-[#1A1A1A]">{feature}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 產品詳細資訊 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-[#0097DC]" />
            產品資訊
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <Calendar className="h-5 w-5 text-[#666666] mt-0.5" />
              <div>
                <p className="text-sm text-[#666666]">發行日期</p>
                <p className="font-semibold text-[#1A1A1A]">{product.details.issueDate}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Calendar className="h-5 w-5 text-[#666666] mt-0.5" />
              <div>
                <p className="text-sm text-[#666666]">到期日期</p>
                <p className="font-semibold text-[#1A1A1A]">{product.details.maturityDate}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <TrendingUp className="h-5 w-5 text-[#666666] mt-0.5" />
              <div>
                <p className="text-sm text-[#666666]">票息率</p>
                <p className="font-semibold text-[#1A1A1A]">{product.details.couponRate}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <DollarSign className="h-5 w-5 text-[#666666] mt-0.5" />
              <div>
                <p className="text-sm text-[#666666]">計價幣別</p>
                <p className="font-semibold text-[#1A1A1A]">{product.details.currency}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Shield className="h-5 w-5 text-[#666666] mt-0.5" />
              <div>
                <p className="text-sm text-[#666666]">信用評等</p>
                <p className="font-semibold text-[#1A1A1A]">{product.details.creditRating}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <DollarSign className="h-5 w-5 text-[#666666] mt-0.5" />
              <div>
                <p className="text-sm text-[#666666]">最低申購金額</p>
                <p className="font-semibold text-[#1A1A1A]">{product.details.minimumPurchase}</p>
              </div>
            </div>
          </div>

          {product.details.underlyingAssets && (
            <>
              <Separator className="my-4" />
              <div>
                <p className="text-sm text-[#666666] mb-2">連結標的（點擊查看個股）</p>
                <div className="flex flex-wrap gap-2">
                  {product.details.underlyingAssets.map((asset: string, idx: number) => {
                    // 提取股票代碼 (例如從 "AAPL (蘋果)" 提取 "AAPL")
                    const symbolMatch = asset.match(/^([A-Z]+)/);
                    const symbol = symbolMatch ? symbolMatch[1] : null;
                    
                    if (symbol) {
                      return (
                        <Badge 
                          key={idx} 
                          variant="outline" 
                          className="text-sm cursor-pointer hover:bg-[#0097DC] hover:text-white hover:border-[#0097DC] transition-colors"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/stock/${symbol}`);
                          }}
                        >
                          {asset}
                        </Badge>
                      );
                    }
                    
                    return (
                      <Badge key={idx} variant="outline" className="text-sm">
                        {asset}
                      </Badge>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {product.details.knockInBarrier && (
            <>
              <Separator className="my-4" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-[#666666]">敲入障礙 (KI)</p>
                  <p className="font-semibold text-[#1A1A1A]">{product.details.knockInBarrier}</p>
                </div>
                <div>
                  <p className="text-sm text-[#666666]">敲出障礙 (KO)</p>
                  <p className="font-semibold text-[#1A1A1A]">{product.details.knockOutBarrier}</p>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* 投資優勢 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-600">
            <TrendingUp className="h-5 w-5" />
            投資優勢
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {product.advantages.map((advantage: string, idx: number) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-[#1A1A1A]">{advantage}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* 風險提示 */}
      <Card className="border-orange-200 bg-orange-50/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-orange-600">
            <AlertTriangle className="h-5 w-5" />
            風險提示
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {product.risks.map((risk: string, idx: number) => (
              <li key={idx} className="flex items-start gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <span className="text-[#666666]">{risk}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* 推薦理專資訊 */}
      <Card className="border-[#0097DC]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5 text-[#0097DC]" />
            專屬理財顧問
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-4">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#0097DC]/10 flex-shrink-0">
              <User className="h-8 w-8 text-[#0097DC]" />
            </div>
            <div className="flex-1">
              <p className="text-xl font-bold text-[#1A1A1A] mb-1">
                {product.advisor.name}
              </p>
              <p className="text-sm text-[#666666] mb-3">
                {product.advisor.title}
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Building2 className="h-4 w-4 text-[#666666]" />
                  <span className="text-[#666666]">{product.advisor.company}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-[#666666]" />
                  <span className="text-[#1A1A1A] font-medium">{product.advisor.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-[#666666]" />
                  <span className="text-[#1A1A1A] font-medium">{product.advisor.email}</span>
                </div>
              </div>
            </div>
          </div>
          
          <Separator className="my-4" />
          
          <div className="flex gap-3">
            <Button className="flex-1 bg-[#0097DC] hover:bg-[#0086C3] text-white">
              <Phone className="h-4 w-4 mr-2" />
              聯繫理專
            </Button>
            <Button variant="outline" className="flex-1">
              <Mail className="h-4 w-4 mr-2" />
              發送郵件
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* 免責聲明 */}
      <Card className="bg-[#FFF9E6] border-[#FFE066]">
        <CardContent className="p-4">
          <div className="flex items-start gap-2">
            <Shield className="h-5 w-5 text-[#F59E0B] flex-shrink-0 mt-0.5" />
            <div className="text-xs text-[#92400E]">
              <p className="font-semibold mb-1">投資風險提醒</p>
              <p>投資一定有風險，基金投資有賺有賠，申購前應詳閱公開說明書。過去績效不代表未來表現。本資訊僅供參考，實際投資請洽專業理財顧問。投資人應自行評估投資風險，審慎投資。</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  if (isMobile) {
    return (
      <div className="h-screen bg-background w-full overflow-hidden flex flex-col">
        <div className="fixed top-0 left-0 right-0 z-50">
          <TopBar />
        </div>
        <main className="flex-1 pt-[50px] pb-16 w-full overflow-y-auto custom-scrollbar">
          <div className="p-4">
            {content}
          </div>
        </main>
        <div className="fixed bottom-0 left-0 right-0 z-50">
          <BottomNavigation />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex w-full bg-background">
      <AppSidebar />
      <SidebarInset className="flex-1">
        <TopBar />
        <main className="flex-1 overflow-auto p-6">
          {content}
        </main>
      </SidebarInset>
    </div>
  );
}

