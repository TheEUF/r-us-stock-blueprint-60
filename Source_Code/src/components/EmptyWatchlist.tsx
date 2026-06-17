import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Search, Star } from "lucide-react";

export function EmptyWatchlist() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center p-6">
      <Card className="max-w-md w-full">
        <CardContent className="text-center p-8">
          {/* Illustration */}
          <div className="mb-6">
            <div className="relative mx-auto w-24 h-24 bg-muted/30 rounded-full flex items-center justify-center">
              <Star className="h-12 w-12 text-muted-foreground/50" />
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                <Plus className="h-4 w-4 text-primary" />
              </div>
            </div>
          </div>

          {/* Content */}
          <h3 className="text-xl font-semibold text-foreground mb-2">
            建立您的交易熱門清單
          </h3>
          
          <p className="text-muted-foreground mb-6">
            還沒有交易熱門股票，搜尋並加入第一檔股票開始追蹤市場動態吧！
          </p>

          {/* Actions */}
          <div className="space-y-3">
            <Button className="w-full" size="lg">
              <Search className="h-4 w-4 mr-2" />
              搜尋股票
            </Button>
            
            <Button variant="outline" className="w-full" size="lg">
              <Star className="h-4 w-4 mr-2" />
              瀏覽熱門股票
            </Button>
          </div>

          {/* Tips */}
          <div className="mt-8 pt-6 border-t border-border">
            <div className="text-sm text-muted-foreground space-y-2">
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>追蹤股價變化與即時報價</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>設定價格提醒與技術指標通知</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>建立多個主題分類清單</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}