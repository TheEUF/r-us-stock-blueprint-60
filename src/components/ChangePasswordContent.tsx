import { useState, useEffect } from "react";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { useIsMobile } from "@/hooks/use-mobile";
import { SuccessOverlay } from "@/components/SuccessOverlay";

interface FormData {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

interface FormErrors {
  oldPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
}

export function ChangePasswordContent() {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [showPasswords, setShowPasswords] = useState({
    old: false,
    new: false,
    confirm: false,
  });
  const [formData, setFormData] = useState<FormData>({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isValid, setIsValid] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const validatePassword = (password: string): boolean => {
    const minLength = password.length >= 8;
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    return minLength && hasUpper && hasLower && hasNumber;
  };

  const validateForm = () => {
    const newErrors: FormErrors = {};
    
    // Check old password - simulate server validation
    if (!formData.oldPassword) {
      newErrors.oldPassword = "請輸入舊密碼";
    } else if (formData.oldPassword === "wrongpassword") {
      newErrors.oldPassword = "舊密碼輸入錯誤，請重新輸入";
    }
    
    if (!formData.newPassword) {
      newErrors.newPassword = "請輸入新密碼";
    } else if (!validatePassword(formData.newPassword)) {
      newErrors.newPassword = "密碼需至少 8 碼，且包含大小寫字母與數字";
    } else if (formData.newPassword === formData.oldPassword) {
      newErrors.newPassword = "新密碼不可與舊密碼相同";
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "請確認新密碼";
    } else if (formData.confirmPassword !== formData.newPassword) {
      newErrors.confirmPassword = "兩次輸入的新密碼不一致";
    }
    
    setErrors(newErrors);
    setIsValid(Object.keys(newErrors).length === 0 && 
               !!formData.oldPassword && 
               !!formData.newPassword && 
               !!formData.confirmPassword);
  };

  useEffect(() => {
    validateForm();
  }, [formData]);

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const togglePasswordVisibility = (field: "old" | "new" | "confirm") => {
    setShowPasswords(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;

    // Simulate API call
    console.log("Changing password...", formData);
    
    // Show success overlay
    setShowSuccess(true);
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    // Auto redirect after manual close
    navigate("/settings");
  };

  return (
    <>
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/settings")}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold text-foreground">更改密碼</h1>
        </div>

        {/* Form */}
        <Card className="p-6 rounded-2xl shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Old Password */}
            <div className="space-y-2">
              <Label htmlFor="oldPassword">舊密碼</Label>
              <div className="relative">
                <Input
                  id="oldPassword"
                  type={showPasswords.old ? "text" : "password"}
                  value={formData.oldPassword}
                  onChange={(e) => handleInputChange("oldPassword", e.target.value)}
                  className={errors.oldPassword ? "border-destructive focus-visible:ring-destructive" : "focus-visible:ring-primary"}
                  placeholder="請輸入舊密碼"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-full px-3"
                  onClick={() => togglePasswordVisibility("old")}
                >
                  {showPasswords.old ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
              {errors.oldPassword && (
                <p className="text-sm text-destructive">{errors.oldPassword}</p>
              )}
            </div>

            {/* New Password */}
            <div className="space-y-2">
              <Label htmlFor="newPassword">新密碼</Label>
              <div className="relative">
                <Input
                  id="newPassword"
                  type={showPasswords.new ? "text" : "password"}
                  value={formData.newPassword}
                  onChange={(e) => handleInputChange("newPassword", e.target.value)}
                  className={errors.newPassword ? "border-destructive focus-visible:ring-destructive" : "focus-visible:ring-primary"}
                  placeholder="請輸入新密碼"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-full px-3"
                  onClick={() => togglePasswordVisibility("new")}
                >
                  {showPasswords.new ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
              {errors.newPassword && (
                <p className="text-sm text-destructive">{errors.newPassword}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">確認新密碼</Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showPasswords.confirm ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                  className={errors.confirmPassword ? "border-destructive focus-visible:ring-destructive" : "focus-visible:ring-primary"}
                  placeholder="請再次輸入新密碼"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-full px-3"
                  onClick={() => togglePasswordVisibility("confirm")}
                >
                  {showPasswords.confirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
              {errors.confirmPassword && (
                <p className="text-sm text-destructive">{errors.confirmPassword}</p>
              )}
            </div>

            {/* Submit Button */}
            <div className={`${isMobile ? "fixed bottom-20 left-4 right-4 z-10" : "pt-6"}`}>
              <Button
                type="submit"
                disabled={!isValid}
                className={`w-full h-12 text-base font-medium rounded-lg transition-all ${
                  isValid 
                    ? "bg-primary hover:bg-primary/90 text-primary-foreground" 
                    : "bg-muted text-muted-foreground cursor-not-allowed"
                }`}
              >
                儲存變更
              </Button>
            </div>
          </form>
        </Card>
      </div>

      {showSuccess && (
        <SuccessOverlay
          message="密碼更改成功"
          onClose={handleSuccessClose}
        />
      )}
    </>
  );
}