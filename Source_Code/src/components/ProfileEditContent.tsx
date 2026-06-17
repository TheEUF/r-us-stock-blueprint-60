import { useState, useEffect } from "react";
import { Camera, Edit2, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";
import { useIsMobile } from "@/hooks/use-mobile";
import { SuccessOverlay } from "@/components/SuccessOverlay";
import { useProfile } from "@/hooks/member";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function ProfileEditContent() {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const { user, isLoading, updateProfile } = useProfile();
  
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: "",
    email: "",
    phone: "",
    birthday: new Date(),
    gender: "男",
    city: "",
    avatar: null as string | null,
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [avatarOpen, setAvatarOpen] = useState(false);

  // 從 user 載入資料
  useEffect(() => {
    if (user) {
      setEditData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        birthday: user.birthday ? new Date(user.birthday) : new Date(),
        gender: user.gender || "男",
        city: user.city || "",
        avatar: user.avatar || null,
      });
    }
  }, [user]);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    // 重置為原始資料
    if (user) {
      setEditData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        birthday: user.birthday ? new Date(user.birthday) : new Date(),
        gender: user.gender || "男",
        city: user.city || "",
        avatar: user.avatar || null,
      });
    }
    setIsEditing(false);
  };

  const handleSave = () => {
    // 更新到 Local Storage
    updateProfile({
      name: editData.name,
      phone: editData.phone,
      birthday: editData.birthday.toISOString(),
      gender: editData.gender,
      city: editData.city,
      avatar: editData.avatar,
    });
    
    setIsEditing(false);
    setShowSuccess(true);
  };

  const handleInputChange = (field: string, value: any) => {
    setEditData(prev => ({ ...prev, [field]: value }));
  };

  const handleAvatarAction = (action: "camera" | "gallery" | "remove") => {
    console.log(`Avatar action: ${action}`);
    if (action === "remove") {
      setEditData(prev => ({ ...prev, avatar: null }));
    }
    setAvatarOpen(false);
    // TODO: Implement actual avatar upload logic here
  };



  const handleSuccessClose = () => {
    setShowSuccess(false);
  };

  // 載入中狀態
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground">載入中...</p>
        </div>
      </div>
    );
  }

  // 格式化註冊日期
  const registrationDate = user?.joinDate 
    ? format(new Date(user.joinDate), "yyyy年MM月dd日")
    : "未知";

  return (
      <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-end">
          {!isEditing && (
            <Button 
              onClick={handleEdit}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              size={isMobile ? "sm" : "default"}
            >
              <Edit2 className="h-4 w-4 mr-2" />
              編輯
            </Button>
          )}
        </div>

        {/* Profile Card */}
        <Card className="shadow-sm rounded-2xl bg-card border border-border">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-xl font-semibold">會員資料</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Avatar */}
            <div className="flex justify-center">
              <div className="relative">
                <Sheet open={avatarOpen} onOpenChange={setAvatarOpen}>
                  <SheetTrigger asChild>
                    <div className="relative cursor-pointer group">
                      <Avatar className="h-24 w-24 border-4 border-background shadow-lg">
                        <AvatarImage src={editData.avatar || ""} alt="User avatar" />
                        <AvatarFallback className="text-xl font-semibold bg-muted text-muted-foreground">
                          {editData.name.charAt(0) || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Camera className="h-6 w-6 text-white" />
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
            </div>

            {/* Form Fields */}
            <div className="grid gap-4">
              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground font-medium">姓名</Label>
                {isEditing ? (
                  <Input
                    id="name"
                    value={editData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    className="focus-visible:ring-primary"
                    placeholder="請輸入姓名"
                  />
                ) : (
                  <div className="px-3 py-2 text-foreground bg-muted/30 rounded-md">
                    {editData.name || "未設定"}
                  </div>
                )}
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-foreground font-medium">手機號碼</Label>
                {isEditing ? (
                  <Input
                    id="phone"
                    value={editData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className="focus-visible:ring-primary"
                    placeholder="請輸入手機號碼"
                  />
                ) : (
                  <div className="px-3 py-2 text-foreground bg-muted/30 rounded-md">
                    {editData.phone || "未設定"}
                  </div>
                )}
              </div>

              {/* Birthday */}
              <div className="space-y-2">
                <Label className="text-foreground font-medium">生日</Label>
                {isEditing ? (
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal focus-visible:ring-primary",
                          !editData.birthday && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {editData.birthday ? format(editData.birthday, "yyyy年MM月dd日") : "選擇生日"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={editData.birthday}
                        onSelect={(date) => handleInputChange("birthday", date || new Date())}
                        disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
                        initialFocus
                        className={cn("p-3 pointer-events-auto")}
                      />
                    </PopoverContent>
                  </Popover>
                ) : (
                  <div className="px-3 py-2 text-foreground bg-muted/30 rounded-md">
                    {format(editData.birthday, "yyyy年MM月dd日")}
                  </div>
                )}
              </div>

              {/* Gender */}
              <div className="space-y-2">
                <Label className="text-foreground font-medium">性別</Label>
                {isEditing ? (
                  <Select value={editData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                    <SelectTrigger className="focus:ring-primary">
                      <SelectValue placeholder="選擇性別" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="男">男</SelectItem>
                      <SelectItem value="女">女</SelectItem>
                      <SelectItem value="其他">其他</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <div className="px-3 py-2 text-foreground bg-muted/30 rounded-md">
                    {editData.gender}
                  </div>
                )}
              </div>

              {/* City */}
              <div className="space-y-2">
                <Label htmlFor="city" className="text-foreground font-medium">居住城市</Label>
                {isEditing ? (
                  <Input
                    id="city"
                    value={editData.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                    className="focus-visible:ring-primary"
                    placeholder="請輸入居住城市"
                  />
                ) : (
                  <div className="px-3 py-2 text-foreground bg-muted/30 rounded-md">
                    {editData.city || "未設定"}
                  </div>
                )}
              </div>

              {/* Email (Read-only) */}
              <div className="space-y-2">
                <Label className="text-muted-foreground font-medium">電子郵件</Label>
                <div className="px-3 py-2 text-muted-foreground bg-muted/50 rounded-md border border-muted">
                  {editData.email || "未設定"}
                </div>
              </div>

              {/* Registration Date (Read-only) */}
              <div className="space-y-2">
                <Label className="text-muted-foreground font-medium">註冊日期</Label>
                <div className="px-3 py-2 text-muted-foreground bg-muted/50 rounded-md border border-muted">
                  {registrationDate}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            {isEditing && (
              <div className={`space-y-3 pt-4 ${isMobile ? "pb-20" : ""}`}>
                <div className={`${isMobile ? "fixed bottom-20 left-4 right-4 z-10 space-y-3" : "space-y-3"}`}>
                  <Button
                    onClick={handleSave}
                    className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground text-base font-medium rounded-lg"
                  >
                    儲存更新
                  </Button>
                  <Button
                    variant={isMobile ? "ghost" : "outline"}
                    onClick={handleCancel}
                    className={`w-full h-12 text-base font-medium rounded-lg ${
                      isMobile ? "text-muted-foreground hover:text-foreground" : ""
                    }`}
                  >
                    取消
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Success Overlay */}
      {showSuccess && (
        <SuccessOverlay
          message="個人資料已更新"
          onClose={handleSuccessClose}
        />
      )}
    </div>
  );
}
