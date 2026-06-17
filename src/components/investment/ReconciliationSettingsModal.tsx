import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';

interface ReconciliationConfig {
  mode: 'api' | 'ai' | 'disabled';
  apiEnabled: boolean;
  apiEndpoint: string;
  apiKey: string;
  bankName: string;
  aiEnabled: boolean;
  emailAccount: string;
  emailKeywords: string;
}

interface ReconciliationSettingsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentConfig?: ReconciliationConfig;
  onSave: (config: ReconciliationConfig) => void;
}

export const ReconciliationSettingsModal = ({
  open,
  onOpenChange,
  currentConfig,
  onSave
}: ReconciliationSettingsModalProps) => {
  const [config, setConfig] = useState<ReconciliationConfig>(
    currentConfig || {
      mode: 'disabled',
      apiEnabled: false,
      apiEndpoint: '',
      apiKey: '',
      bankName: '',
      aiEnabled: false,
      emailAccount: '',
      emailKeywords: ''
    }
  );

  const handleSave = () => {
    onSave(config);
    onOpenChange(false);
  };

  const updateConfig = (updates: Partial<ReconciliationConfig>) => {
    setConfig({ ...config, ...updates });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>自動對帳設定 – 此 FCN</DialogTitle>
          <DialogDescription>
            設定後，系統將根據配置自動檢查配息是否入帳
          </DialogDescription>
        </DialogHeader>

        <Tabs 
          value={config.apiEnabled ? 'api' : config.aiEnabled ? 'ai' : 'disabled'} 
          onValueChange={(value) => {
            if (value === 'api') {
              updateConfig({ mode: 'api', apiEnabled: true, aiEnabled: false });
            } else if (value === 'ai') {
              updateConfig({ mode: 'ai', apiEnabled: false, aiEnabled: true });
            } else {
              updateConfig({ mode: 'disabled', apiEnabled: false, aiEnabled: false });
            }
          }}
          className="w-full"
        >
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="disabled">關閉</TabsTrigger>
            <TabsTrigger value="api">API 對帳</TabsTrigger>
            <TabsTrigger value="ai">AI 對帳</TabsTrigger>
          </TabsList>

          <TabsContent value="disabled" className="space-y-4 mt-4">
            <Card className="p-4">
              <p className="text-sm text-muted-foreground">
                自動對帳功能已關閉，所有配息收款狀態需手動確認。
              </p>
            </Card>
          </TabsContent>

          <TabsContent value="api" className="space-y-4 mt-4">
            <Card className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="api-enabled" className="text-base font-medium">
                    啟用 API 自動對帳
                  </Label>
                  <p className="text-sm text-muted-foreground mt-1">
                    透過銀行/券商 API 自動查詢入帳狀態
                  </p>
                </div>
                <Switch
                  id="api-enabled"
                  checked={config.apiEnabled}
                  onCheckedChange={(checked) => updateConfig({ apiEnabled: checked })}
                />
              </div>

              {config.apiEnabled && (
                <div className="space-y-4 pt-4 border-t">
                  <div className="space-y-2">
                    <Label htmlFor="bank-name">銀行/券商名稱</Label>
                    <Input
                      id="bank-name"
                      placeholder="例如：花旗銀行、富邦證券"
                      value={config.bankName}
                      onChange={(e) => updateConfig({ bankName: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="api-endpoint">API Endpoint URL</Label>
                    <Input
                      id="api-endpoint"
                      placeholder="https://api.example.com/transactions"
                      value={config.apiEndpoint}
                      onChange={(e) => updateConfig({ apiEndpoint: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="api-key">API Key / Token</Label>
                    <Input
                      id="api-key"
                      type="password"
                      placeholder="••••••••••••••••"
                      value={config.apiKey}
                      onChange={(e) => updateConfig({ apiKey: e.target.value })}
                    />
                    <p className="text-xs text-muted-foreground">
                      API Key 將加密儲存，不會明文顯示
                    </p>
                  </div>

                  <div className="bg-primary/5 p-3 rounded-md">
                    <p className="text-sm text-foreground">
                      <strong>說明：</strong>系統會在每一期配息日後，透過 API 查詢是否入帳，並自動更新「已收款」狀態與自動對帳標記。
                    </p>
                  </div>
                </div>
              )}
            </Card>
          </TabsContent>

          <TabsContent value="ai" className="space-y-4 mt-4">
            <Card className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="ai-enabled" className="text-base font-medium">
                    啟用 AI 自動對帳
                  </Label>
                  <p className="text-sm text-muted-foreground mt-1">
                    透過 AI 分析 Email 或文件來判斷入帳狀態
                  </p>
                </div>
                <Switch
                  id="ai-enabled"
                  checked={config.aiEnabled}
                  onCheckedChange={(checked) => updateConfig({ aiEnabled: checked })}
                />
              </div>

              {config.aiEnabled && (
                <div className="space-y-4 pt-4 border-t">
                  <div className="space-y-2">
                    <Label htmlFor="email-account">Email 帳號 / 信箱來源</Label>
                    <Input
                      id="email-account"
                      placeholder="例如：invest@example.com"
                      value={config.emailAccount}
                      onChange={(e) => updateConfig({ emailAccount: e.target.value })}
                    />
                    <p className="text-xs text-muted-foreground">
                      系統將監控此信箱收到的銀行通知信件
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email-keywords">關鍵字規則（選填）</Label>
                    <Textarea
                      id="email-keywords"
                      placeholder="例如：入帳通知、配息、利息收入"
                      rows={3}
                      value={config.emailKeywords}
                      onChange={(e) => updateConfig({ emailKeywords: e.target.value })}
                    />
                    <p className="text-xs text-muted-foreground">
                      留白則由 AI 自動判斷，填寫後可提高辨識準確度
                    </p>
                  </div>

                  <div className="bg-primary/5 p-3 rounded-md">
                    <p className="text-sm text-foreground">
                      <strong>說明：</strong>系統未來會透過 AI 分析 email 或文件內容來判斷是否入帳，並自動勾選「已收款」。若疑似未入帳則發出警示。
                    </p>
                  </div>
                </div>
              )}
            </Card>
          </TabsContent>
        </Tabs>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            取消
          </Button>
          <Button onClick={handleSave}>
            儲存設定
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
