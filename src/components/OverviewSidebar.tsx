import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

interface OverviewSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function OverviewSidebar({ isOpen, onClose }: OverviewSidebarProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="left" className="w-[300px]">
        <SheetHeader>
          <SheetTitle>總覽</SheetTitle>
        </SheetHeader>
        <div className="mt-6">
          <p className="text-muted-foreground">總覽功能即將推出</p>
        </div>
      </SheetContent>
    </Sheet>
  );
}