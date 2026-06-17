import { useState, useEffect } from "react";
import { useProfile } from "@/hooks/member";
import { Camera, ChevronRight, Settings, User, Shield, FileText, CreditCard, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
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



const menuItems = [
  { icon: User, label: "個人資料編輯", href: "/profile/edit" },
  { icon: CreditCard, label: "訂閱管理", href: "/profile/subscription" },
  { icon: Shield, label: "隱私權條款", href: "/profile/privacy" },
  { icon: FileText, label: "免責聲明", href: "/profile/disclaimer" },
];

export function ProfileContent() {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [avatarOpen, setAvatarOpen] = useState(false);
  const { user, isLoading, error } = useProfile();

  // 使用 Mock 資料或預設值
  const memberData = user || {
    id: "user_001",
    name: "示範用戶",
    email: "demo@example.com",
    memberLevel: "free" as const,
    avatar: undefined,
    isVerified: true,
    registeredAt: new Date(),
    lastLoginAt: new Date(),
    settings: {
      notifications: {
        priceAlert: true,
        newsAlert: true,
        earningsAlert: true,
        systemNotification: true,
      },
      display: {
        language: "zh-TW",
        timezone: "Asia/Taipei",
        currency: "USD",
        numberFormat: "en-US",
        theme: "light",
      },
      privacy: {
        profileVisibility: "private",
        trackingHistoryVisibility: "private",
        portfolioVisibility: "private",
        allowCookies: true,
      },
    },
  };

  const version = "1.0.0";

  const handleAvatarAction = (action: "camera" | "gallery" | "remove") => {
    console.log(`Avatar action: ${action}`);
    setAvatarOpen(false);
    // Implement avatar upload/remove logic here
  };

  const handleUpgrade = () => {
    console.log("Upgrade membership");
    // Implement upgrade logic here
  };

  const handleLogout = () => {
    console.log("Logout");
    // Implement logout logic here
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto p-6 space-y-6">
        {/* Member Info Card */}
        <Card className="p-8 shadow-sm rounded-2xl bg-card border border-border">
          <div className="flex flex-col items-center text-center space-y-6">
            {/* Avatar with Upload */}
            <div className="relative">
              <Sheet open={avatarOpen} onOpenChange={setAvatarOpen}>
                <SheetTrigger asChild>
                  <div className="relative cursor-pointer group">
                    <Avatar className="h-32 w-32 border-4 border-background shadow-lg">
                      <AvatarImage src={memberData.avatar || ""} alt={memberData.name} />
                      <AvatarFallback className="text-2xl font-semibold bg-muted text-muted-foreground">
                        {memberData.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Camera className="h-8 w-8 text-white" />
                    </div>
                  </div>
                </SheetTrigger>
                <SheetContent side={isMobile ? "bottom" : "right"} className="rounded-t-2xl">
                  <SheetHeader>
                    <SheetTitle>更換大頭照</SheetTitle>
                    <SheetDescription>選擇一個動作來更新您的個人照片</SheetDescription>
                  </SheetHeader>
                  <div className="grid gap-4 py-6">
                    <Button 
                      variant="outline" 
                      onClick={() => handleAvatarAction("camera")}
                      className="justify-start h-12 text-left"
                    >
                      <Camera className="mr-3 h-5 w-5" />
                      {isMobile ? "拍照上傳" : "使用相機"}
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => handleAvatarAction("gallery")}
                      className="justify-start h-12 text-left"
                    >
                      <User className="mr-3 h-5 w-5" />
                      從相簿選擇
                    </Button>
                    <Button 
                      variant="destructive" 
                      onClick={() => handleAvatarAction("remove")}
                      className="justify-start h-12 text-left"
                    >
                      移除照片
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {/* Member Info */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">{memberData.name}</h2>
              <Badge 
                variant={memberData.memberLevel === "pro" || memberData.memberLevel === "vip" ? "default" : "secondary"}
                className="px-4 py-1 text-sm font-medium"
              >
                {memberData.memberLevel === "vip" ? "VIP會員" : memberData.memberLevel === "pro" ? "Pro會員" : "一般會員"}
              </Badge>
            </div>

            {/* Upgrade Button */}
            {memberData.memberLevel === "free" && (
              <Button 
                onClick={handleUpgrade}
                className="bg-warning hover:bg-warning/90 text-warning-foreground px-12 py-3 text-lg font-semibold rounded-xl shadow-md hover:shadow-lg transition-all"
              >
                升級會員
              </Button>
            )}
          </div>
        </Card>

        {/* Menu Items */}
        <Card className="shadow-sm rounded-2xl bg-card border border-border overflow-hidden">
          {menuItems.map((item, index) => (
            <button
              key={item.label}
              onClick={() => navigate(item.href)}
              className={`w-full flex items-center justify-between p-6 hover:bg-muted/50 transition-colors group ${
                index !== menuItems.length - 1 ? "border-b border-border" : ""
              }`}
            >
              <div className="flex items-center space-x-4">
                <div className="p-2 rounded-lg bg-muted/50 group-hover:bg-muted transition-colors">
                  <item.icon className="h-5 w-5 text-muted-foreground" />
                </div>
                <span className="text-foreground font-medium text-lg">{item.label}</span>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-foreground transition-colors" />
            </button>
          ))}
        </Card>

        {/* Version Info */}
        <div className="text-center text-sm text-muted-foreground py-4">
          版本 {version}
        </div>

        {/* Logout Button */}
        <div className="flex justify-center pt-4">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button 
                variant="default" 
                className="px-8 bg-primary hover:bg-primary/90"
              >
                <LogOut className="mr-2 h-4 w-4" />
                登出
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>確認登出</AlertDialogTitle>
                <AlertDialogDescription>
                  您確定要登出帳戶嗎？
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>取消</AlertDialogCancel>
                <AlertDialogAction onClick={handleLogout}>
                  確認登出
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </div>
  );
}