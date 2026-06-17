import { format } from 'date-fns';
import { zhTW } from 'date-fns/locale';
import { Lightbulb, AlertCircle, ChevronDown, ChevronUp, Trash2, MessageCircle } from 'lucide-react';
import { FeedbackTicket, STATUS_CONFIG } from '@/types/feedback';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { StarRating } from './StarRating';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface TicketCardProps {
  ticket: FeedbackTicket;
  onRate: (ticketId: string, rating: number) => void;
  onDelete?: (ticketId: string) => void;
}

export const TicketCard = ({ ticket, onRate, onDelete }: TicketCardProps) => {
  const [isRating, setIsRating] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const statusConfig = STATUS_CONFIG[ticket.status];

  const TypeIcon = ticket.type === 'suggestion' ? Lightbulb : AlertCircle;
  const typeLabel = ticket.type === 'suggestion' ? '建議' : '問題';

  const hasDescription = ticket.description && ticket.description.length > 0;
  const hasAdminResponse = ticket.adminResponse && ticket.adminResponse.length > 0;

  return (
    <div className="rounded-lg border bg-card p-3 space-y-2">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <code className="bg-muted px-1.5 py-0.5 rounded font-mono">
            #{ticket.ticketNumber}
          </code>
          <Badge variant="outline" className="text-xs gap-1">
            <TypeIcon className="h-3 w-3" />
            {typeLabel}
          </Badge>
        </div>
        <div className="flex items-center gap-1">
          <Badge className={cn('text-xs', statusConfig.className)}>
            {statusConfig.label}
          </Badge>
          {ticket.status === 'resolved' && onDelete && (
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-muted-foreground hover:text-destructive"
              onClick={() => onDelete(ticket.id)}
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          )}
        </div>
      </div>

      <p className="font-medium text-sm">{ticket.title}</p>

      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground">
          {format(new Date(ticket.submittedAt), 'yyyy/MM/dd HH:mm', { locale: zhTW })}
        </p>
        {(hasDescription || hasAdminResponse) && (
          <Button
            variant="ghost"
            size="sm"
            className="h-6 px-2 text-xs text-muted-foreground"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? (
              <>收合 <ChevronUp className="h-3 w-3 ml-1" /></>
            ) : (
              <>展開 <ChevronDown className="h-3 w-3 ml-1" /></>
            )}
          </Button>
        )}
      </div>

      {/* Expandable Content */}
      {isExpanded && (
        <div className="pt-2 border-t space-y-3">
          {hasDescription && (
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground">問題描述：</p>
              <p className="text-xs text-foreground bg-muted/50 p-2 rounded">
                {ticket.description}
              </p>
            </div>
          )}
          {hasAdminResponse && (
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                <MessageCircle className="h-3 w-3" />
                客服回覆：
              </p>
              <p className="text-xs text-foreground bg-primary/5 border-l-2 border-primary p-2 rounded-r">
                {ticket.adminResponse}
              </p>
            </div>
          )}
        </div>
      )}

      {ticket.status === 'resolved' && (
        <div className="pt-2 border-t space-y-2">
          {ticket.rating && !isRating ? (
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">您的評分：</span>
              <StarRating value={ticket.rating} readonly size="sm" />
              <Button
                variant="link"
                size="sm"
                className="h-auto p-0 text-xs"
                onClick={() => setIsRating(true)}
              >
                修改
              </Button>
            </div>
          ) : (
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">
                {ticket.rating ? '修改評分：' : '請為此次服務評分：'}
              </p>
              <div className="flex items-center gap-2">
                <StarRating
                  value={ticket.rating}
                  onChange={(rating) => {
                    onRate(ticket.id, rating);
                    setIsRating(false);
                  }}
                />
                {isRating && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-auto p-1 text-xs"
                    onClick={() => setIsRating(false)}
                  >
                    取消
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
