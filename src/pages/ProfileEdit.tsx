import { AppSidebar } from "@/components/AppSidebar";
import { TopBar } from "@/components/TopBar";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { BottomNavigation } from "@/components/BottomNavigation";
import { ProfileEditContent } from "@/components/ProfileEditContent";
import { useIsMobile } from "@/hooks/use-mobile";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ProfileEdit() {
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
            <ProfileEditContent />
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
          <h1 className="text-xl font-semibold">個人資料編輯</h1>
        </header>
        <main className="flex-1 overflow-auto p-6">
          <ProfileEditContent />
        </main>
      </SidebarInset>
    </div>
  );
}