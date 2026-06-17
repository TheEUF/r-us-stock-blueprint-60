import { AppSidebar } from "@/components/AppSidebar";
import { TopBar } from "@/components/TopBar";
import { BottomNavigation } from "@/components/BottomNavigation";
import { WatchlistPortfolioContent } from "@/components/WatchlistPortfolioContent";
import { useIsMobile } from "@/hooks/use-mobile";
import { SidebarInset } from "@/components/ui/sidebar";

// Combined Watchlist/Portfolio page component
export default function WatchlistPortfolio() {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <div className="h-screen bg-background w-full overflow-hidden flex flex-col">
        <div className="fixed top-0 left-0 right-0 z-50">
          <TopBar />
        </div>
        <main className="flex-1 pt-[50px] pb-16 w-full overflow-y-auto custom-scrollbar">
          <WatchlistPortfolioContent />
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
        <main className="flex-1 overflow-auto">
          <WatchlistPortfolioContent />
        </main>
      </SidebarInset>
    </div>
  );
}