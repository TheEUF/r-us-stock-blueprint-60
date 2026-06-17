import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  Investment, 
  StructuredInvestment,
  Transaction, 
  InvestmentEvent, 
  Comment, 
  Document 
} from '@/types/investment';
import { 
  mockTransactions, 
  mockEvents, 
  mockComments, 
  mockDocuments 
} from '@/data/mockInvestments';
import { 
  Building2, 
  User, 
  TrendingUp, 
  DollarSign, 
  Calendar, 
  FileText,
  MessageSquare,
  Clock,
  AlertCircle
} from 'lucide-react';
import { FCNDetailedView } from './FCNDetailedView';

interface InvestmentDetailDrawerProps {
  investment: Investment | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdate?: (investment: Investment) => void;
}

export const InvestmentDetailDrawer = ({ 
  investment, 
  open, 
  onOpenChange,
  onUpdate
}: InvestmentDetailDrawerProps) => {
  if (!investment) return null;

  const transactions = mockTransactions.filter(t => t.investmentId === investment.id);
  const events = mockEvents.filter(e => e.investmentId === investment.id);
  const comments = mockComments.filter(c => c.investmentId === investment.id);
  const documents = mockDocuments.filter(d => d.investmentId === investment.id);

  const formatCurrency = (value: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('zh-TW');
  };

  const isProfitable = investment.unrealizedPnL >= 0;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-3xl overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="text-2xl">{investment.name}</SheetTitle>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="font-mono">{investment.ticker || investment.isin}</span>
            <span>•</span>
            <Badge variant="outline">
              {investment.type === 'stock' ? '股票' : investment.type === 'bond' ? '債券' : '結構債'}
            </Badge>
          </div>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Overview Card */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              投資概覽
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">投入本金</p>
                <p className="text-lg font-semibold financial-number">
                  {formatCurrency(investment.initialInvestment, investment.currency)}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">目前市值</p>
                <p className="text-lg font-semibold financial-number">
                  {formatCurrency(investment.currentValue, investment.currency)}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">未實現損益</p>
                <p className={`text-lg font-semibold financial-number ${
                  isProfitable ? 'text-profit' : 'text-loss'
                }`}>
                  {formatCurrency(investment.unrealizedPnL, investment.currency)}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">報酬率</p>
                <p className={`text-lg font-semibold financial-number ${
                  isProfitable ? 'text-profit' : 'text-loss'
                }`}>
                  {investment.unrealizedPnLPercent >= 0 ? '+' : ''}{investment.unrealizedPnLPercent.toFixed(2)}%
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">建倉日期</p>
                <p className="text-sm font-medium">{formatDate(investment.entryDate)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">持有天數</p>
                <p className="text-sm font-medium">{investment.holdingDays} 天</p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t">
              <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                <Building2 className="h-4 w-4" />
                交易通路資訊
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">金融機構</span>
                  <span className="font-medium">{investment.institution}</span>
                </div>
                {investment.institutionUnit && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">單位/Desk</span>
                    <span className="font-medium">{investment.institutionUnit}</span>
                  </div>
                )}
                {investment.salesPerson && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sales Person</span>
                    <span className="font-medium">{investment.salesPerson}</span>
                  </div>
                )}
                {investment.rmName && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">理專/AE</span>
                    <span className="font-medium">{investment.rmName}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Structured product specific info */}
            {investment.type === 'structured' && (
              <div className="mt-6 pt-6 border-t">
                <h4 className="text-sm font-semibold mb-3">結構型商品資訊</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">產品類型</span>
                    <p className="font-medium">{investment.productType}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Issuer</span>
                    <p className="font-medium">{investment.issuer}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Coupon p.a.</span>
                    <p className="font-medium">{investment.couponPA}%</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Tenor</span>
                    <p className="font-medium">{investment.tenor} months</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">KI Level</span>
                    <p className="font-medium">{investment.kiLevel}%</p>
                  </div>
                  {investment.cushion && (
                    <div>
                      <span className="text-muted-foreground">Cushion</span>
                      <p className={`font-medium ${
                        investment.cushion < 15 ? 'text-loss' : 'text-profit'
                      }`}>
                        {investment.cushion.toFixed(1)}%
                      </p>
                    </div>
                  )}
                </div>
                
                <div className="mt-4">
                  <p className="text-sm text-muted-foreground mb-2">底層標的</p>
                  <div className="space-y-1">
                    {investment.underlyings.map((underlying, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="font-mono">{underlying.ticker}</span>
                        <span className="text-muted-foreground">
                          Fixing: ${underlying.fixingPrice.toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </Card>

          {/* Tabs for different sections */}
          <Tabs defaultValue={investment.type === 'structured' ? 'fcn-details' : 'transactions'} className="w-full">
            <TabsList className={`grid w-full ${investment.type === 'structured' ? 'grid-cols-5' : 'grid-cols-4'}`}>
              {investment.type === 'structured' && (
                <TabsTrigger value="fcn-details">FCN詳情</TabsTrigger>
              )}
              <TabsTrigger value="transactions">交易紀錄</TabsTrigger>
              <TabsTrigger value="events">事件</TabsTrigger>
              <TabsTrigger value="comments">互動</TabsTrigger>
              <TabsTrigger value="documents">文件</TabsTrigger>
            </TabsList>

            {/* FCN Detailed View Tab */}
            {investment.type === 'structured' && (
              <TabsContent value="fcn-details" className="mt-4">
                <FCNDetailedView 
                  investment={investment as StructuredInvestment}
                  onUpdate={(updated) => onUpdate?.(updated)}
                />
              </TabsContent>
            )}

            <TabsContent value="transactions" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">交易紀錄</h3>
                <Button size="sm" variant="outline">新增交易</Button>
              </div>
              <div className="border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>類型</TableHead>
                      <TableHead>日期</TableHead>
                      <TableHead className="text-right">數量</TableHead>
                      <TableHead className="text-right">單價</TableHead>
                      <TableHead className="text-right">金額</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactions.map((txn) => (
                      <TableRow key={txn.id}>
                        <TableCell>
                          <Badge variant="outline">
                            {txn.type.toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm">{formatDate(txn.date)}</TableCell>
                        <TableCell className="text-right financial-number">
                          {txn.quantity.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right financial-number">
                          ${txn.price.toFixed(2)}
                        </TableCell>
                        <TableCell className="text-right financial-number font-medium">
                          {formatCurrency(txn.amount, txn.currency)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="events" className="space-y-4">
              <h3 className="font-semibold">投資事件時間軸</h3>
              <div className="space-y-4">
                {events.map((event) => (
                  <Card key={event.id} className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Clock className="h-4 w-4 text-primary" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <Badge variant="outline">
                            {event.type === 'dividend' ? '股息' :
                             event.type === 'coupon' ? '付息' :
                             event.type === 'ko_observation' ? 'KO觀察' :
                             event.type === 'rm_alert' ? 'RM提醒' : '事件'}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{formatDate(event.date)}</span>
                        </div>
                        <p className="text-sm">{event.description}</p>
                        {event.amount && (
                          <p className="text-sm font-medium text-profit">
                            {formatCurrency(event.amount, investment.currency)}
                          </p>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="comments" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">RM × 客戶互動</h3>
              </div>
              <div className="space-y-4">
                {comments.map((comment) => (
                  <Card key={comment.id} className="p-4">
                    <div className="flex items-start gap-3">
                      <div className={`h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        comment.authorType === 'rm' ? 'bg-primary/10' : 'bg-accent/10'
                      }`}>
                        <User className={`h-4 w-4 ${
                          comment.authorType === 'rm' ? 'text-primary' : 'text-accent'
                        }`} />
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-sm">{comment.authorName}</p>
                            <p className="text-xs text-muted-foreground">
                              {comment.authorType === 'rm' ? 'RM' : '客戶'}
                            </p>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {new Date(comment.timestamp).toLocaleString('zh-TW')}
                          </span>
                        </div>
                        <p className="text-sm">{comment.content}</p>
                        {comment.tags && comment.tags.length > 0 && (
                          <div className="flex gap-1 flex-wrap">
                            {comment.tags.map((tag, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}
                        {comment.needsFollowUp && comment.followUpDate && (
                          <div className="flex items-center gap-2 text-xs text-amber-600">
                            <AlertCircle className="h-3 w-3" />
                            需追蹤：{formatDate(comment.followUpDate)}
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
              <Card className="p-4">
                <Textarea placeholder="新增訊息或建議..." rows={3} />
                <div className="flex justify-end mt-2">
                  <Button size="sm">發送</Button>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="documents" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">相關文件</h3>
                <Button size="sm" variant="outline">上傳文件</Button>
              </div>
              <div className="border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>檔名</TableHead>
                      <TableHead>類型</TableHead>
                      <TableHead>上傳人</TableHead>
                      <TableHead>上傳時間</TableHead>
                      <TableHead></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {documents.map((doc) => (
                      <TableRow key={doc.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">{doc.name}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{doc.type}</Badge>
                        </TableCell>
                        <TableCell className="text-sm">{doc.uploadedBy}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {new Date(doc.uploadedAt).toLocaleDateString('zh-TW')}
                        </TableCell>
                        <TableCell>
                          <Button size="sm" variant="ghost">下載</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </SheetContent>
    </Sheet>
  );
};
