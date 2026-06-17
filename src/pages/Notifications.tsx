import { AppSidebar } from "@/components/AppSidebar";
import { BottomNavigation } from "@/components/BottomNavigation";
import { TopBar } from "@/components/TopBar";
import { NotificationsContent } from "@/components/NotificationsContent";

export default function Notifications() {
  return (
    <div className="flex h-screen bg-background">
      <AppSidebar />
      <div className="flex-1 flex flex-col">
        <main className="flex-1 overflow-hidden">
          <NotificationsContent />
        </main>
        <BottomNavigation />
      </div>
    </div>
  );
}