import { AppSidebar } from "@/components/AppSidebar";
import { TopBar } from "@/components/TopBar";
import { BottomNavigation } from "@/components/BottomNavigation";
import { AdvisorRecommendations } from "@/components/AdvisorRecommendations";
import { useIsMobile } from "@/hooks/use-mobile";
import { SidebarInset } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

// Financial Center page component
export default function FinancialCenter() {
  const isMobile = useIsMobile();
  const navigate = useNavigate();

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
              onClick={() => navigate("/")}
              className="mr-2 mb-4"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <AdvisorRecommendations />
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
            onClick={() => navigate("/")}
            className="mr-2 mb-4"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <AdvisorRecommendations />
        </main>
      </SidebarInset>
    </div>
  );
}

