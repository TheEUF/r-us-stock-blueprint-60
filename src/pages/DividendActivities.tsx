import { TopBar } from "@/components/TopBar";
import { AppSidebar } from "@/components/AppSidebar";
import { BottomNavigation } from "@/components/BottomNavigation";
import { SidebarProvider } from "@/components/ui/sidebar";
import { DividendActivitiesContent } from "@/components/DividendActivitiesContent";
import { useIsMobile } from "@/hooks/use-mobile";

export default function DividendActivities() {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <div className="min-h-screen bg-background">
        <TopBar />
        <main className="pb-16">
          <div className="p-4">
            <DividendActivitiesContent />
          </div>
        </main>
        <BottomNavigation />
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
            <h1 className="text-2xl font-bold mb-6">除息活動</h1>
            <DividendActivitiesContent />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}