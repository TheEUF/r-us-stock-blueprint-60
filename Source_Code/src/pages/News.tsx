import { TopBar } from "@/components/TopBar";
import { AppSidebar } from "@/components/AppSidebar";
import { BottomNavigation } from "@/components/BottomNavigation";
import { SidebarProvider } from "@/components/ui/sidebar";
import { NewsContent } from "@/components/NewsContent";
import { useIsMobile } from "@/hooks/use-mobile";

export default function News() {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <div className="h-screen bg-background w-full overflow-hidden flex flex-col">
        <div className="fixed top-0 left-0 right-0 z-50">
          <TopBar />
        </div>
        <main className="flex-1 pt-[50px] pb-16 w-full overflow-y-auto custom-scrollbar">
          <div className="p-4">
            <NewsContent />
          </div>
        </main>
        <div className="fixed bottom-0 left-0 right-0 z-50">
          <BottomNavigation />
        </div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <TopBar />
          <main className="flex-1 p-6">
            <NewsContent />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}