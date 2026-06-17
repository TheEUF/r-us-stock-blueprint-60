import { X, User, Settings, HelpCircle, LogOut, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface ProfileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProfileSidebar({ isOpen, onClose }: ProfileSidebarProps) {
  const navigate = useNavigate();

  const menuItems = [
    {
      icon: Wallet,
      label: "理財中心",
      path: "/financial-center",
      description: "查看理財與支援"
    },
    {
      icon: User,
      label: "個人資料",
      path: "/profile",
      description: "帳戶設定與偏好"
    },
    {
      icon: Settings,
      label: "設定",
      path: "/settings",
      description: "應用程式設定"
    },
    {
      icon: HelpCircle,
      label: "幫助中心",
      path: "/help-center",
      description: "常見問題與支援"
    }
  ];

  const handleItemClick = (path: string) => {
    navigate(path);
    onClose();
  };

  const handleLogout = () => {
    // Add logout logic here
    console.log("Logout clicked");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-80 bg-white shadow-lg z-50 flex flex-col">
        <div className="p-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">會員/設定</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="h-8 w-8"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* User Info Section */}
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-900">會員用戶</div>
                <div className="text-xs text-gray-500">一般會員</div>
              </div>
            </div>
          </div>

          {/* Main Navigation */}
          <div className="space-y-1 mb-6">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.path}
                  onClick={() => handleItemClick(item.path)}
                  className="w-full flex items-center p-3 text-left hover:bg-gray-50 rounded-lg transition-colors group"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                    <Icon className="h-5 w-5 text-gray-600" />
                  </div>
                  <div className="ml-3 flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-900">
                      {item.label}
                    </div>
                    <div className="text-xs text-gray-500 truncate">
                      {item.description}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Logout Button */}
          <div className="pt-4 border-t border-gray-200">
            <button
              onClick={handleLogout}
              className="w-full flex items-center p-3 text-left hover:bg-red-50 rounded-lg transition-colors group"
            >
              <div className="flex-shrink-0 w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-200 transition-colors">
                <LogOut className="h-5 w-5 text-red-600" />
              </div>
              <div className="ml-3 flex-1 min-w-0">
                <div className="text-sm font-medium text-red-600">
                  登出
                </div>
                <div className="text-xs text-red-500 truncate">
                  結束當前會話
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
