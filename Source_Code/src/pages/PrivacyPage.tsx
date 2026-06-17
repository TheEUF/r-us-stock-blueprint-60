import { AppSidebar } from "@/components/AppSidebar";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function PrivacyPage() {
  const navigate = useNavigate();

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
          <h1 className="text-xl font-semibold">隱私權條款</h1>
        </header>

        <div className="flex flex-1 flex-col gap-4 p-4 md:p-6">
          <div className="max-w-4xl mx-auto w-full">
            <Card className="p-8">
              <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold mb-4">隱私權政策</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  最後更新日期：2025 年 11 月 2 日
                </p>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-3">1. 資料收集</h3>
                  <p className="text-muted-foreground mb-4">
                    我們收集您在使用美股輕鬆投服務時提供的個人資料，包括但不限於：
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>帳戶資訊：姓名、電子郵件地址、密碼</li>
                    <li>使用資料：瀏覽記錄、搜尋歷史、自選股清單</li>
                    <li>裝置資訊：IP 地址、瀏覽器類型、作業系統</li>
                    <li>交易資訊：庫存記錄、投資組合資料</li>
                  </ul>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-3">2. 資料使用</h3>
                  <p className="text-muted-foreground mb-4">
                    我們使用收集的資料用於以下目的：
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>提供、維護和改善我們的服務</li>
                    <li>個人化您的使用體驗</li>
                    <li>發送服務通知和更新資訊</li>
                    <li>分析使用趨勢以優化功能</li>
                    <li>防止詐欺和確保安全</li>
                  </ul>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-3">3. 資料分享</h3>
                  <p className="text-muted-foreground mb-4">
                    我們不會出售您的個人資料。我們僅在以下情況下分享您的資料：
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>經您同意</li>
                    <li>與服務提供商合作以提供服務</li>
                    <li>遵守法律要求或法律程序</li>
                    <li>保護我們的權利、財產或安全</li>
                  </ul>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-3">4. 資料安全</h3>
                  <p className="text-muted-foreground">
                    我們採用業界標準的安全措施來保護您的個人資料，包括加密傳輸、安全儲存和存取控制。然而，沒有任何網路傳輸或電子儲存方法是
                    100% 安全的，我們無法保證絕對的安全性。
                  </p>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-3">5. Cookie 使用</h3>
                  <p className="text-muted-foreground">
                    我們使用 Cookie 和類似技術來改善您的使用體驗、分析網站流量和個人化內容。您可以透過瀏覽器設定管理
                    Cookie 偏好，但這可能會影響某些功能的使用。
                  </p>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-3">6. 您的權利</h3>
                  <p className="text-muted-foreground mb-4">
                    您對您的個人資料擁有以下權利：
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>存取和更新您的個人資料</li>
                    <li>要求刪除您的個人資料</li>
                    <li>反對或限制資料處理</li>
                    <li>資料可攜權</li>
                    <li>撤回同意</li>
                  </ul>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-3">7. 兒童隱私</h3>
                  <p className="text-muted-foreground">
                    我們的服務不針對 18 歲以下的兒童。我們不會故意收集兒童的個人資料。如果您發現兒童向我們提供了個人資料，請聯繫我們，我們將採取措施刪除該資料。
                  </p>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-3">8. 政策變更</h3>
                  <p className="text-muted-foreground">
                    我們可能會不時更新本隱私權政策。我們將透過在網站上發布新的隱私權政策來通知您任何變更。建議您定期查看本頁面以了解任何變更。
                  </p>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-3">9. 聯絡我們</h3>
                  <p className="text-muted-foreground mb-4">
                    如果您對本隱私權政策有任何疑問或疑慮，請透過以下方式聯繫我們：
                  </p>
                  <ul className="list-none space-y-2 text-muted-foreground">
                    <li>電子郵件：privacy@usstock.com</li>
                    <li>客服專線：0800-123-456</li>
                    <li>地址：台北市信義區信義路五段 7 號</li>
                  </ul>
                </section>
              </div>
            </Card>
          </div>
        </div>
      </SidebarInset>
    </>
  );
}
