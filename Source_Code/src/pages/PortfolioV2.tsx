/**
 * PortfolioV2 - 新版投資庫存管理頁面
 * 整合新的投資管理系統架構
 */

import { AppSidebar } from "@/components/AppSidebar";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export default function PortfolioV2() {
  return (
    <>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="#">主功能</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage>庫存 V2</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min p-8">
            <h1 className="text-3xl font-bold mb-4">投資庫存管理 V2</h1>
            <p className="text-muted-foreground">
              這是新版的投資庫存管理頁面，整合了新的投資管理系統架構。
            </p>
            <div className="mt-8 p-4 border rounded-lg">
              <h2 className="text-xl font-semibold mb-2">功能開發中</h2>
              <ul className="list-disc list-inside space-y-2 text-sm">
                <li>✅ 基礎頁面結構</li>
                <li>✅ 路由配置</li>
                <li>⏳ 投資總覽組件</li>
                <li>⏳ 投資列表組件</li>
                <li>⏳ 新增投資對話框</li>
                <li>⏳ 投資詳情抽屜</li>
              </ul>
            </div>
          </div>
        </div>
      </SidebarInset>
    </>
  );
}
