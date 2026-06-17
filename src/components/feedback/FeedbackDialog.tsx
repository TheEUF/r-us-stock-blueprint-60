import { useState, useEffect } from 'react';
import { MessageSquarePlus, Lightbulb, AlertCircle, Send } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { FeedbackTicket, FeedbackType } from '@/types/feedback';
import {
  createTicket,
  saveTicket,
  getTickets,
  updateTicketRating,
  deleteTicket,
  initializeDemoData,
} from '@/lib/feedbackStorage';
import { TicketCard } from './TicketCard';

interface FeedbackDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const MAX_DESCRIPTION_LENGTH = 500;

export const FeedbackDialog = ({ open, onOpenChange }: FeedbackDialogProps) => {
  const { toast } = useToast();
  const [type, setType] = useState<FeedbackType>('suggestion');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tickets, setTickets] = useState<FeedbackTicket[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      initializeDemoData();
      setTickets(getTickets());
    }
  }, [open]);

  const handleSubmit = () => {
    if (!title.trim()) {
      toast({
        title: '請輸入標題',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    const ticket = createTicket(type, title.trim(), description.trim());
    saveTicket(ticket);

    toast({
      title: '已成功提交！',
      description: (
        <div className="mt-1">
          <p className="text-sm">
            工單編號：<code className="bg-muted px-1 rounded">{ticket.ticketNumber}</code>
          </p>
          <p className="text-xs mt-1 text-muted-foreground">
            您可以在此視窗下方追蹤處理進度
          </p>
        </div>
      ),
    });

    // Reset form
    setType('suggestion');
    setTitle('');
    setDescription('');
    setTickets(getTickets());
    setIsSubmitting(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey && title.trim()) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleRate = (ticketId: string, rating: number) => {
    updateTicketRating(ticketId, rating);
    setTickets(getTickets());
    toast({
      title: '感謝您的評分！',
      description: '您的回饋將幫助我們持續改進服務',
    });
  };

  const handleDelete = (ticketId: string) => {
    deleteTicket(ticketId);
    setTickets(getTickets());
    toast({
      title: '已刪除工單',
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] max-h-[85vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MessageSquarePlus className="h-5 w-5" />
            聯絡客服
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-hidden flex flex-col">
          {/* Submit Form */}
          <div className="space-y-4 pb-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium">類型</Label>
              <RadioGroup
                value={type}
                onValueChange={(v) => setType(v as FeedbackType)}
                className="flex gap-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="suggestion" id="suggestion" />
                  <Label
                    htmlFor="suggestion"
                    className="flex items-center gap-1.5 cursor-pointer"
                  >
                    <Lightbulb className="h-4 w-4 text-yellow-500" />
                    建議
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="issue" id="issue" />
                  <Label
                    htmlFor="issue"
                    className="flex items-center gap-1.5 cursor-pointer"
                  >
                    <AlertCircle className="h-4 w-4 text-red-500" />
                    問題
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="title" className="text-sm font-medium">
                標題 <span className="text-destructive">*</span>
              </Label>
              <Input
                id="title"
                placeholder="請簡述您的建議或問題"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="description" className="text-sm font-medium">
                  詳細描述
                </Label>
                <span className={`text-xs ${description.length > MAX_DESCRIPTION_LENGTH ? 'text-destructive' : 'text-muted-foreground'}`}>
                  {description.length}/{MAX_DESCRIPTION_LENGTH}
                </span>
              </div>
              <Textarea
                id="description"
                placeholder="請提供更多細節（選填）"
                value={description}
                onChange={(e) => setDescription(e.target.value.slice(0, MAX_DESCRIPTION_LENGTH))}
                rows={3}
              />
            </div>

            <Button
              onClick={handleSubmit}
              disabled={isSubmitting || !title.trim()}
              className="w-full"
            >
              <Send className="h-4 w-4 mr-2" />
              提交
            </Button>
          </div>

          <Separator />

          {/* History Section */}
          <div className="flex-1 overflow-hidden pt-4">
            <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
              📋 我的歷史提交
              {tickets.length > 0 && (
                <span className="text-muted-foreground">（{tickets.length} 筆）</span>
              )}
            </h4>

            {tickets.length === 0 ? (
              <div className="text-center py-8 space-y-2">
                <p className="text-sm text-muted-foreground">尚無提交記錄</p>
                <p className="text-xs text-muted-foreground">
                  有任何建議或遇到問題？歡迎提交讓我們知道！
                </p>
              </div>
            ) : (
              <ScrollArea className="h-[220px] pr-4">
                <div className="space-y-3">
                  {tickets.map((ticket) => (
                    <TicketCard
                      key={ticket.id}
                      ticket={ticket}
                      onRate={handleRate}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              </ScrollArea>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
