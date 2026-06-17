import { AppSidebar } from "@/components/AppSidebar";
import { TopBar } from "@/components/TopBar";
import { SidebarInset } from "@/components/ui/sidebar";
import { BottomNavigation } from "@/components/BottomNavigation";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HelpCircle, MessageCircle, Phone, Mail, FileText } from "lucide-react";

export default function HelpCenter() {
  const isMobile = useIsMobile();
  const navigate = useNavigate();

  const faqItems = [
    {
      question: "如何新增自選股票？",
      answer: "在自選股頁面點擊右上角的「新增自選」按鈕，輸入股票代號即可新增。"
    },
    {
      question: "如何查看股票詳情？",
      answer: "點擊任何股票卡片或搜尋結果中的股票，即可進入詳細報價頁面。"
    },
    {
      question: "如何升級會員？",
      answer: "前往個人資料頁面，點擊「升級會員」按鈕即可完成升級。"
    },
    {
      question: "忘記密碼怎麼辦？",
      answer: "在登入頁面點擊「忘記密碼」，系統將發送重設連結至您的註冊信箱。"
    }
  ];

  const contactMethods = [
    {
      icon: MessageCircle,
      title: "線上客服",
      description: "24小時線上客服支援",
      action: "開始對話"
    },
    {
      icon: Phone,
      title: "客服專線",
      description: "02-1234-5678",
      action: "撥打電話"
    },
    {
      icon: Mail,
      title: "客服信箱",
      description: "support@example.com",
      action: "發送郵件"
    }
  ];

  if (isMobile) {
    return (
      <div className="h-screen bg-background w-full overflow-hidden flex flex-col">
        <div className="fixed top-0 left-0 right-0 z-50">
          <TopBar />
        </div>
        <main className="flex-1 pt-[50px] pb-16 w-full overflow-y-auto custom-scrollbar">
          <div className="p-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/profile")}
              className="mr-2 mb-4"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>

            <h1 className="text-2xl font-bold text-[#1A1A1A] mb-6">幫助中心</h1>

            {/* FAQ Section */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HelpCircle className="h-5 w-5 text-[#0097DC]" />
                  常見問題
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {faqItems.map((item, index) => (
                  <div key={index} className="border-l-4 border-[#0097DC]/20 pl-4">
                    <h3 className="font-semibold text-[#1A1A1A] mb-2">{item.question}</h3>
                    <p className="text-[#666666] text-sm">{item.answer}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Contact Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 text-[#0097DC]" />
                  聯絡我們
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {contactMethods.map((method, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-[#E0E0E0] rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-[#0097DC]/10">
                        <method.icon className="h-5 w-5 text-[#0097DC]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#1A1A1A]">{method.title}</h3>
                        <p className="text-sm text-[#666666]">{method.description}</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      {method.action}
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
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
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/profile")}
            className="mr-2 mb-4"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>

          <h1 className="text-3xl font-bold text-[#1A1A1A] mb-8">幫助中心</h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* FAQ Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HelpCircle className="h-5 w-5 text-[#0097DC]" />
                  常見問題
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {faqItems.map((item, index) => (
                  <div key={index} className="border-l-4 border-[#0097DC]/20 pl-4">
                    <h3 className="font-semibold text-[#1A1A1A] mb-2">{item.question}</h3>
                    <p className="text-[#666666]">{item.answer}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Contact Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 text-[#0097DC]" />
                  聯絡我們
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {contactMethods.map((method, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-[#E0E0E0] rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-[#0097DC]/10">
                        <method.icon className="h-5 w-5 text-[#0097DC]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#1A1A1A]">{method.title}</h3>
                        <p className="text-sm text-[#666666]">{method.description}</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      {method.action}
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </main>
      </SidebarInset>
    </div>
  );
}
