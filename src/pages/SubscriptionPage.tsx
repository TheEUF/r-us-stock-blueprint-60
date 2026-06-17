import { AppSidebar } from "@/components/AppSidebar";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, Check, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function SubscriptionPage() {
  const navigate = useNavigate();

  const plans = [
    {
      name: "一般會員",
      level: "basic",
      price: "免費",
      features: [
        { text: "基本股票資訊查詢", included: true },
        { text: "自選股追蹤（最多 10 檔）", included: true },
        { text: "基本財報數據", included: true },
        { text: "即時報價", included: false },
        { text: "進階技術分析", included: false },
        { text: "AI 選股策略", included: false },
      ],
      current: true,
    },
    {
      name: "Pro 會員",
      level: "pro",
      price: "NT$ 299/月",
      features: [
        { text: "基本股票資訊查詢", included: true },
        { text: "自選股追蹤（最多 50 檔）", included: true },
        { text: "完整財報數據", included: true },
        { text: "即時報價", included: true },
        { text: "進階技術分析", included: true },
        { text: "AI 選股策略", included: false },
      ],
      current: false,
    },
    {
      name: "VIP 會員",
      level: "vip",
      price: "NT$ 599/月",
      features: [
        { text: "基本股票資訊查詢", included: true },
        { text: "自選股追蹤（無限制）", included: true },
        { text: "完整財報數據", included: true },
        { text: "即時報價", included: true },
        { text: "進階技術分析", included: true },
        { text: "AI 選股策略", included: true },
      ],
      current: false,
    },
  ];

  return (
    <>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/profile")}
            className="mr-2"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-xl font-semibold">訂閱管理</h1>
        </header>

        <div className="flex flex-1 flex-col gap-4 p-4 md:p-6">
          <div className="max-w-6xl mx-auto w-full">
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">選擇適合您的方案</h2>
              <p className="text-muted-foreground">
                升級會員享受更多功能，提升您的投資決策效率
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {plans.map((plan) => (
                <Card
                  key={plan.level}
                  className={`p-6 relative ${
                    plan.current
                      ? "border-primary shadow-lg"
                      : "border-border"
                  }`}
                >
                  {plan.current && (
                    <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary">
                      目前方案
                    </Badge>
                  )}

                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                    <div className="text-3xl font-bold text-primary mb-4">
                      {plan.price}
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-start gap-2">
                        {feature.included ? (
                          <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                        ) : (
                          <X className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                        )}
                        <span
                          className={
                            feature.included
                              ? "text-foreground"
                              : "text-muted-foreground"
                          }
                        >
                          {feature.text}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Button
                    className="w-full"
                    variant={plan.current ? "outline" : "default"}
                    disabled={plan.current}
                  >
                    {plan.current ? "目前方案" : "升級方案"}
                  </Button>
                </Card>
              ))}
            </div>

            <div className="mt-8 p-6 bg-muted/50 rounded-lg">
              <h3 className="font-semibold mb-2">訂閱說明</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• 訂閱採月付制，可隨時取消</li>
                <li>• 升級後立即生效，降級則於下個計費週期生效</li>
                <li>• 支援信用卡、LINE Pay、Apple Pay 等多種付款方式</li>
                <li>• 如有任何問題，請聯繫客服：support@usstock.com</li>
              </ul>
            </div>
          </div>
        </div>
      </SidebarInset>
    </>
  );
}
