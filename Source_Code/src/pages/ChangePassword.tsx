import { AppSidebar } from "@/components/AppSidebar";
import { TopBar } from "@/components/TopBar";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { BottomNavigation } from "@/components/BottomNavigation";
import { ChangePasswordContent } from "@/components/ChangePasswordContent";
import { useIsMobile } from "@/hooks/use-mobile";

export default function ChangePassword() {
  const isMobile = useIsMobile();

  return (
    <div className="flex min-h-screen w-full">
      {!isMobile && <AppSidebar />}
      <SidebarInset className="flex flex-col flex-1">
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            {!isMobile && <SidebarTrigger className="-ml-1" />}
          </div>
          <TopBar />
        </header>
        <main className="flex-1 p-4">
          <ChangePasswordContent />
        </main>
        {isMobile && <BottomNavigation />}
      </SidebarInset>
    </div>
  );
}