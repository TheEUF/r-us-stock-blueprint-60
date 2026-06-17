import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SuccessOverlayProps {
  message: string;
  onClose: () => void;
}

export function SuccessOverlay({ message, onClose }: SuccessOverlayProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-background rounded-lg p-8 max-w-sm w-full text-center">
        <CheckCircle className="h-16 w-16 text-success mx-auto mb-4" />
        <h2 className="text-lg font-semibold text-foreground mb-2">{message}</h2>
        <Button 
          onClick={onClose}
          className="w-full bg-primary hover:bg-primary/90"
        >
          確定
        </Button>
      </div>
    </div>
  );
}