import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface SelectWatchlistGroupDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectGroup: (group: number) => void;
  stockSymbol: string;
  stockName: string;
}

export const SelectWatchlistGroupDialog: React.FC<SelectWatchlistGroupDialogProps> = ({
  isOpen,
  onClose,
  onSelectGroup,
  stockSymbol,
  stockName,
}) => {
  const groups = [
    { id: 1, name: "群組一" },
    { id: 2, name: "群組二" },
    { id: 3, name: "群組三" },
    { id: 4, name: "群組四" },
    { id: 5, name: "群組五" },
  ];

  const handleSelectGroup = (groupId: number) => {
    onSelectGroup(groupId);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>選擇群組</DialogTitle>
          <DialogDescription>
            將 {stockSymbol} {stockName} 加入自選股群組
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 py-4">
          {groups.map((group) => (
            <Button
              key={group.id}
              variant="outline"
              className="w-full justify-start text-left hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300"
              onClick={() => handleSelectGroup(group.id)}
            >
              {group.name}
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};
