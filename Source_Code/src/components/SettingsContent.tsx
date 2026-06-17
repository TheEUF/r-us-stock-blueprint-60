import { useState } from "react";
import { Lock, Trash2, LogOut, ChevronRight, Fingerprint, Bell, Palette } from "lucide-react";
import { useColorMode } from "@/contexts/ColorModeContext";
import type { ColorMode } from "@/contexts/ColorModeContext";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useNavigate } from "react-router-dom";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const settingsItems = [
  { icon: Lock, label: "更改密碼", href: "/change-password" },
  { icon: Trash2, label: "刪除帳戶", href: "/profile/delete-account", destructive: true },
];

export function SettingsContent() {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const { colorMode, setColorMode } = useColorMode();

  // 生物辨識登入狀態
  const [biometricEnabled, setBiometricEnabled] = useState(false);

  // 推播設定狀態
  const [pushNotifications, setPushNotifications] = useState({
    all: true,
    watchlist: true,
    market: true,
    financial: true,
  });

  const handleLogout = () => {
    console.log("Logout");
    // Implement logout logic here
  };

  const handleDeleteAccount = () => {
    console.log("Delete account");
    // Implement delete account logic here
  };

  const handleBiometricToggle = (checked: boolean) => {
    setBiometricEnabled(checked);
    console.log("生物辨識登入:", checked ? "開啟" : "關閉");
  };

  const handlePushToggle = (key: keyof typeof pushNotifications, checked: boolean) => {
    // 如果是切換「全部」，則同步所有其他選項
    if (key === 'all') {
      setPushNotifications({
        all: checked,
        watchlist: checked,
        market: checked,
        financial: checked,
      });
    } else {
      const newSettings = {
        ...pushNotifications,
        [key]: checked,
      };
      // 檢查是否所有子選項都開啟，如果是則自動開啟「全部」
      const allEnabled = newSettings.watchlist && newSettings.market && newSettings.financial;
      newSettings.all = allEnabled;
      setPushNotifications(newSettings);
    }
    console.log("推播設定更新:", key, checked);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* 顏色模式設定 */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Palette className="h-5 w-5 text-[#0097DC]" />
            顏色模式
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <p className="text-sm text-[#666666] mb-4">
              選擇股價漲跌的顏色顯示模式
            </p>
            <div className="space-y-2">
              <button
                onClick={() => setColorMode('taiwan')}
                className={`w-full flex items-center justify-between p-4 rounded-lg border-2 transition-all ${
                  colorMode === 'taiwan'
                    ? 'border-[#0097DC] bg-[#0097DC]/5'
                    : 'border-border hover:border-[#0097DC]/50'
                }`}
              >
                <div className="flex flex-col items-start">
                  <span className="font-medium">台股模式</span>
                  <span className="text-sm text-[#666666] mt-1">
                    上漲 <span className="text-[#E74C3C] font-semibold">紅色</span> / 下跌 <span className="text-[#27AE60] font-semibold">綠色</span>
                  </span>
                </div>
                {colorMode === 'taiwan' && (
                  <div className="h-5 w-5 rounded-full bg-[#0097DC] flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-white" />
                  </div>
                )}
              </button>
              <button
                onClick={() => setColorMode('us')}
                className={`w-full flex items-center justify-between p-4 rounded-lg border-2 transition-all ${
                  colorMode === 'us'
                    ? 'border-[#0097DC] bg-[#0097DC]/5'
                    : 'border-border hover:border-[#0097DC]/50'
                }`}
              >
                <div className="flex flex-col items-start">
                  <span className="font-medium">美股模式</span>
                  <span className="text-sm text-[#666666] mt-1">
                    上漲 <span className="text-green-600 font-semibold">綠色</span> / 下跌 <span className="text-red-600 font-semibold">紅色</span>
                  </span>
                </div>
                {colorMode === 'us' && (
                  <div className="h-5 w-5 rounded-full bg-[#0097DC] flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-white" />
                  </div>
                )}
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 生物辨識登入 */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Fingerprint className="h-5 w-5 text-[#0097DC]" />
            安全設定
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="biometric" className="text-base font-medium">
                生物辨識登入
              </Label>
              <p className="text-sm text-[#666666]">
                使用指紋或臉部辨識快速登入
              </p>
            </div>
            <Switch
              id="biometric"
              checked={biometricEnabled}
              onCheckedChange={handleBiometricToggle}
            />
          </div>
        </CardContent>
      </Card>

      {/* 推播設定 */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Bell className="h-5 w-5 text-[#0097DC]" />
            推播通知
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* 全部推播 */}
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="push-all" className="text-base font-medium">
                全部推播
              </Label>
              <p className="text-sm text-[#666666]">
                開啟所有推播通知
              </p>
            </div>
            <Switch
              id="push-all"
              checked={pushNotifications.all}
              onCheckedChange={(checked) => handlePushToggle('all', checked)}
            />
          </div>

          <Separator />

          {/* 自選股訊息推播 */}
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="push-watchlist" className="text-base font-medium">
                自選股訊息推播
              </Label>
              <p className="text-sm text-[#666666]">
                接收自選股票的價格變動與重要訊息
              </p>
            </div>
            <Switch
              id="push-watchlist"
              checked={pushNotifications.watchlist}
              onCheckedChange={(checked) => handlePushToggle('watchlist', checked)}
            />
          </div>

          {/* 大盤訊息推播 */}
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="push-market" className="text-base font-medium">
                大盤訊息推播
              </Label>
              <p className="text-sm text-[#666666]">
                接收市場指數與大盤動態
              </p>
            </div>
            <Switch
              id="push-market"
              checked={pushNotifications.market}
              onCheckedChange={(checked) => handlePushToggle('market', checked)}
            />
          </div>

          {/* 理財訊息推播 */}
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="push-financial" className="text-base font-medium">
                理財訊息推播
              </Label>
              <p className="text-sm text-[#666666]">
                接收理財產品與投資建議
              </p>
            </div>
            <Switch
              id="push-financial"
              checked={pushNotifications.financial}
              onCheckedChange={(checked) => handlePushToggle('financial', checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Settings Items */}
      <Card className="p-0 overflow-hidden">
        {settingsItems.map((item, index) => (
          <div key={item.label}>
            {item.destructive ? (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <button
                    className={`w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors ${
                      index !== settingsItems.length - 1 ? "border-b border-border" : ""
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <item.icon className={`h-5 w-5 ${item.destructive ? "text-destructive" : "text-muted-foreground"}`} />
                      <span className={`${item.destructive ? "text-destructive" : "text-foreground"}`}>
                        {item.label}
                      </span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>確認刪除帳戶</AlertDialogTitle>
                    <AlertDialogDescription>
                      此操作無法復原。您的所有資料將被永久刪除。
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>取消</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={handleDeleteAccount}
                      className="bg-destructive hover:bg-destructive/90"
                    >
                      確認刪除
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            ) : (
              <button
                onClick={() => navigate(item.href)}
                className={`w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors ${
                  index !== settingsItems.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <div className="flex items-center space-x-3">
                  <item.icon className="h-5 w-5 text-muted-foreground" />
                  <span className="text-foreground">{item.label}</span>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </button>
            )}
          </div>
        ))}
      </Card>

    </div>
  );
}