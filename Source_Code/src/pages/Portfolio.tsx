import { AppSidebar } from "@/components/AppSidebar";
import { TopBar } from "@/components/TopBar";
import { BottomNavigation } from "@/components/BottomNavigation";
import { useIsMobile } from "@/hooks/use-mobile";
import { SidebarInset } from "@/components/ui/sidebar";

export default function Portfolio() {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <div className="h-screen bg-background w-full overflow-hidden flex flex-col">
        <div className="fixed top-0 left-0 right-0 z-50">
          <TopBar />
        </div>
        <main className="flex-1 pt-16 pb-16 w-full overflow-hidden">
          <iframe
            src="https://euf-super-platform.lovable.app/investments"
            className="w-full h-full border-0"
            title="投資管理 CRM"
            allow="clipboard-read; clipboard-write"
          />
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
      <SidebarInset className="flex-1 flex flex-col">
        <TopBar />
        <main className="flex-1 overflow-hidden">
          <iframe
            src="https://euf-super-platform.lovable.app/investments"
            className="w-full h-full border-0"
            title="投資管理 CRM"
            allow="clipboard-read; clipboard-write"
          />
        </main>
      </SidebarInset>
    </div>
  );
}
