import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, Shield, Calendar, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

// 理專推薦產品數據
const advisorProducts = [
  {
    id: "1",
    type: "結構債",
    name: "高盛 EKI 自動贖回債券",
    issuer: "高盛",
    description: "連結 AAPL、MSFT、GOOGL 三檔美股，季配息 12% 年化收益",
    features: ["保本設計", "季配息", "自動贖回"],
    returnRate: "12%",
    riskLevel: "中等",
    minInvestment: "$100,000",
    maturity: "2年",
    highlights: ["熱門推薦", "限時優惠"],
    color: "purple",
    advisor: {
      name: "王大明",
      company: "玉山銀行",
      title: "資深理財專員"
    }
  },
  {
    id: "2",
    type: "債券",
    name: "美國政府公債 2030",
    issuer: "美國財政部",
    description: "AAA 最高信評，穩定收益，半年付息",
    features: ["AAA信評", "政府擔保", "半年付息"],
    returnRate: "3.5%",
    riskLevel: "低風險",
    minInvestment: "$50,000",
    maturity: "6年",
    highlights: ["穩健首選"],
    color: "green",
    advisor: {
      name: "李美玲",
      company: "國泰世華銀行",
      title: "財富管理顧問"
    }
  },
  {
    id: "3",
    type: "結構債",
    name: "瑞銀 雪球型債券",
    issuer: "瑞銀集團",
    description: "連結台積電、輝達，向下敲入保護，高收益潛力",
    features: ["KI保護", "月配息", "提前贖回"],
    returnRate: "15%",
    riskLevel: "中高",
    minInvestment: "$200,000",
    maturity: "3年",
    highlights: ["高收益", "新品上架"],
    color: "blue",
    advisor: {
      name: "張志偉",
      company: "中國信託銀行",
      title: "投資理財專員"
    }
  },
  {
    id: "4",
    type: "債券",
    name: "台積電公司債 2028",
    issuer: "台積電",
    description: "AA+ 信評，台灣科技龍頭，穩定配息",
    features: ["AA+信評", "台幣計價", "半年付息"],
    returnRate: "4.25%",
    riskLevel: "低風險",
    minInvestment: "NT$500,000",
    maturity: "4年",
    highlights: ["台股首選"],
    color: "indigo",
    advisor: {
      name: "陳雅婷",
      company: "台新銀行",
      title: "理財規劃師"
    }
  },
  {
    id: "5",
    type: "基金",
    name: "AI 科技成長基金",
    issuer: "貝萊德",
    description: "聚焦人工智慧、雲端運算等高成長科技產業",
    features: ["主動管理", "多元配置", "月配息可選"],
    returnRate: "年化 18%",
    riskLevel: "高風險",
    minInvestment: "$10,000",
    maturity: "開放式",
    highlights: ["熱門推薦", "AI概念"],
    color: "orange",
    advisor: {
      name: "林建宏",
      company: "富邦銀行",
      title: "資深財富顧問"
    }
  },
  {
    id: "6",
    type: "結構債",
    name: "摩根大通 鳳凰債券",
    issuer: "摩根大通",
    description: "連結標普500指數，保本比率80%，月配息設計",
    features: ["保本80%", "月配息", "指數連結"],
    returnRate: "10%",
    riskLevel: "中等",
    minInvestment: "$150,000",
    maturity: "2年",
    highlights: ["穩健推薦"],
    color: "teal",
    advisor: {
      name: "黃淑芬",
      company: "兆豐銀行",
      title: "財富管理專員"
    }
  }
];

const riskColors = {
  "低風險": "bg-green-100 text-green-800",
  "中等": "bg-yellow-100 text-yellow-800",
  "中高": "bg-orange-100 text-orange-800",
  "高風險": "bg-red-100 text-red-800"
};

export function AdvisorRecommendations() {
  const navigate = useNavigate();

  const handleProductClick = (productId: string) => {
    navigate(`/product/${productId}`);
  };

  return (
    <div className="space-y-6">
      {/* 標題區 */}
      <div className="bg-background border-b border-[#E0E0E0] px-3 py-2 md:px-6 md:py-3">
        <div className="flex items-center justify-between h-9 md:h-10">
          <div className="flex items-center gap-2">
            <h2 className="text-lg md:text-xl font-bold text-[#1A1A1A]">理專推薦產品</h2>
            <p className="text-xs md:text-sm text-[#666666] hidden md:block">專業理財顧問為您精選的投資商品</p>
          </div>
          <Button variant="outline" className="text-sm h-9 md:h-10 px-3 md:px-4">
            聯繫理專
          </Button>
        </div>
        <p className="text-xs text-[#666666] md:hidden mt-1">專業理財顧問為您精選的投資商品</p>
      </div>

      {/* 產品網格 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {advisorProducts.map((product) => (
          <Card 
            key={product.id} 
            className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-[#0097DC]"
            onClick={() => handleProductClick(product.id)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between mb-2">
                <Badge className={`bg-${product.color}-500 hover:bg-${product.color}-600 text-white`}>
                  {product.type}
                </Badge>
                <Badge className={riskColors[product.riskLevel as keyof typeof riskColors]}>
                  {product.riskLevel}
                </Badge>
              </div>
              <CardTitle className="text-lg font-bold text-[#1A1A1A] leading-tight">
                {product.name}
              </CardTitle>
              <p className="text-xs text-[#666666] mb-2">{product.issuer}</p>
              
              {/* 推薦理專資訊 */}
              <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[#EAEAEA]">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#0097DC]/10">
                  <User className="h-4 w-4 text-[#0097DC]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[#666666]">推薦理專</p>
                  <p className="text-sm font-semibold text-[#1A1A1A] truncate">
                    {product.advisor.company} {product.advisor.name}
                  </p>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* 推薦標籤 */}
              {product.highlights.length > 0 && (
                <div className="flex gap-2 flex-wrap">
                  {product.highlights.map((highlight, idx) => (
                    <Badge 
                      key={idx} 
                      variant="outline" 
                      className="text-xs border-[#0097DC] text-[#0097DC]"
                    >
                      {highlight}
                    </Badge>
                  ))}
                </div>
              )}

              {/* 描述 */}
              <p className="text-sm text-[#666666] line-clamp-2">
                {product.description}
              </p>

              {/* 收益率 - 突出顯示 */}
              <div className="bg-gradient-to-r from-[#0097DC]/10 to-[#0097DC]/5 rounded-lg p-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-[#0097DC]" />
                  <span className="text-sm text-[#666666]">預期收益</span>
                </div>
                <span className="text-xl font-bold text-[#0097DC]">
                  {product.returnRate}
                </span>
              </div>

              {/* 產品特色 */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Shield className="h-4 w-4 text-[#666666]" />
                  <span className="text-[#666666]">最低投資：</span>
                  <span className="font-semibold text-[#1A1A1A]">{product.minInvestment}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-[#666666]" />
                  <span className="text-[#666666]">到期期限：</span>
                  <span className="font-semibold text-[#1A1A1A]">{product.maturity}</span>
                </div>
              </div>

              {/* 特點標籤 */}
              <div className="flex gap-2 flex-wrap pt-2 border-t border-[#EAEAEA]">
                {product.features.map((feature, idx) => (
                  <Badge 
                    key={idx} 
                    variant="secondary"
                    className="text-xs bg-[#F3F4F6] text-[#666666]"
                  >
                    {feature}
                  </Badge>
                ))}
              </div>

              {/* 操作按鈕 */}
              <Button 
                className="w-full bg-[#0097DC] hover:bg-[#0086C3] text-white"
                onClick={(e) => {
                  e.stopPropagation();
                  handleProductClick(product.id);
                }}
              >
                了解詳情
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 免責聲明 */}
      <Card className="bg-[#FFF9E6] border-[#FFE066]">
        <CardContent className="p-4">
          <div className="flex items-start gap-2">
            <Shield className="h-5 w-5 text-[#F59E0B] flex-shrink-0 mt-0.5" />
            <div className="text-xs text-[#92400E]">
              <p className="font-semibold mb-1">投資風險提醒</p>
              <p>投資一定有風險，基金投資有賺有賠，申購前應詳閱公開說明書。過去績效不代表未來表現。以上推薦產品僅供參考，實際投資請洽專業理財顧問。</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

