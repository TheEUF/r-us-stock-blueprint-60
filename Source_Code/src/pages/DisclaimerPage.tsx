import { AppSidebar } from "@/components/AppSidebar";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function DisclaimerPage() {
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
          <h1 className="text-xl font-semibold">免責聲明</h1>
        </header>

        <div className="flex flex-1 flex-col gap-4 p-4 md:p-6">
          <div className="max-w-4xl mx-auto w-full">
            <Card className="p-8">
              <div className="flex items-center gap-3 mb-6 p-4 bg-warning/10 border border-warning/30 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-warning flex-shrink-0" />
                <p className="text-sm font-medium">
                  請仔細閱讀以下免責聲明。使用本服務即表示您同意這些條款。
                </p>
              </div>

              <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold mb-4">免責聲明</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  最後更新日期：2025 年 11 月 2 日
                </p>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-3">1. 一般聲明</h3>
                  <p className="text-muted-foreground">
                    美股輕鬆投（以下簡稱「本平台」）提供的所有資訊、數據、分析和工具僅供參考，不構成任何投資建議、推薦或要約。本平台不對任何投資決策的結果承擔責任。
                  </p>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-3">2. 投資風險</h3>
                  <p className="text-muted-foreground mb-4">
                    投資涉及風險，包括但不限於：
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>市場風險：股票價格可能上漲或下跌，您可能損失部分或全部投資</li>
                    <li>匯率風險：外幣投資可能因匯率波動而產生額外損失</li>
                    <li>流動性風險：某些證券可能難以在合理價格下買賣</li>
                    <li>系統性風險：整體市場或經濟因素可能影響所有投資</li>
                  </ul>
                  <p className="text-muted-foreground mt-4">
                    過去的表現不代表未來的結果。投資前請務必評估您的財務狀況和風險承受能力。
                  </p>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-3">3. 資訊準確性</h3>
                  <p className="text-muted-foreground mb-4">
                    雖然我們努力確保本平台提供的資訊準確和最新，但我們不保證：
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>資訊的完整性、準確性或時效性</li>
                    <li>資料來源的可靠性</li>
                    <li>技術分析或評分系統的有效性</li>
                    <li>第三方連結內容的準確性</li>
                  </ul>
                  <p className="text-muted-foreground mt-4">
                    使用者應自行驗證所有資訊，並在做出投資決策前諮詢專業財務顧問。
                  </p>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-3">4. 非專業建議</h3>
                  <p className="text-muted-foreground">
                    本平台提供的內容不構成專業的財務、法律、稅務或投資建議。我們不是註冊投資顧問或經紀商。任何投資決策應基於您自己的研究和專業顧問的建議。
                  </p>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-3">5. 第三方服務</h3>
                  <p className="text-muted-foreground">
                    本平台可能包含第三方網站、服務或內容的連結。我們不對這些第三方的內容、政策或做法負責。使用第三方服務的風險由您自行承擔。
                  </p>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-3">6. 技術問題</h3>
                  <p className="text-muted-foreground mb-4">
                    我們不保證本平台的服務將：
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>不間斷或無錯誤地運行</li>
                    <li>免於病毒或其他有害組件</li>
                    <li>在所有裝置或瀏覽器上正常運作</li>
                    <li>資料不會遺失或損壞</li>
                  </ul>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-3">7. 責任限制</h3>
                  <p className="text-muted-foreground">
                    在法律允許的最大範圍內，本平台及其關聯公司、董事、員工和代理人不對任何直接、間接、偶然、特殊、懲罰性或後果性損害承擔責任，包括但不限於利潤損失、資料遺失或業務中斷。
                  </p>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-3">8. 使用者責任</h3>
                  <p className="text-muted-foreground mb-4">
                    使用本平台即表示您同意：
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>自行承擔所有投資決策的風險和責任</li>
                    <li>遵守所有適用的法律和法規</li>
                    <li>不將本平台用於非法或未經授權的目的</li>
                    <li>保護您的帳戶安全和登入憑證</li>
                  </ul>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-3">9. 法律管轄</h3>
                  <p className="text-muted-foreground">
                    本免責聲明受中華民國法律管轄。任何爭議應提交台灣台北地方法院管轄。
                  </p>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-3">10. 聲明變更</h3>
                  <p className="text-muted-foreground">
                    我們保留隨時修改本免責聲明的權利。任何變更將在本頁面發布後立即生效。繼續使用本平台即表示您接受修改後的條款。
                  </p>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-3">11. 聯絡資訊</h3>
                  <p className="text-muted-foreground mb-4">
                    如果您對本免責聲明有任何疑問，請聯繫我們：
                  </p>
                  <ul className="list-none space-y-2 text-muted-foreground">
                    <li>電子郵件：legal@usstock.com</li>
                    <li>客服專線：0800-123-456</li>
                    <li>地址：台北市信義區信義路五段 7 號</li>
                  </ul>
                </section>

                <div className="mt-8 p-6 bg-muted/50 border border-border rounded-lg">
                  <p className="text-sm font-semibold mb-2">重要提醒</p>
                  <p className="text-sm text-muted-foreground">
                    投資有風險，入市需謹慎。本平台提供的所有資訊僅供參考，不構成投資建議。請在做出任何投資決策前，務必進行充分的研究並諮詢專業財務顧問。
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </SidebarInset>
    </>
  );
}
