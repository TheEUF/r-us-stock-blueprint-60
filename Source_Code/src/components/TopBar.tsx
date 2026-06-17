import { Search, Bell, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { ProfileSidebar } from "./ProfileSidebar";
import { SearchDropdown } from "./SearchDropdown";
import { useStockSearch } from "@/hooks/useStockSearch";

export function TopBar() {
  const navigate = useNavigate();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Debounce 搜尋查詢
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // 使用搜尋 Hook
  const { data: searchResults, isLoading } = useStockSearch(
    debouncedQuery,
    debouncedQuery.trim().length > 0
  );

  // 點擊外部關閉下拉選單
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // 當有搜尋結果時顯示下拉選單
  useEffect(() => {
    if (searchQuery.trim() && (searchResults || isLoading)) {
      setIsDropdownOpen(true);
    }
  }, [searchQuery, searchResults, isLoading]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleCloseDropdown = () => {
    setIsDropdownOpen(false);
    setSearchQuery("");
  };

  return (
    <header className="h-[50px] border-b border-border bg-background flex items-center px-3 md:px-4 gap-2 md:gap-4">
      {/* Profile/Member icon on the left */}
      <Button 
        variant="ghost" 
        size="icon"
        className="touch-target"
        onClick={() => setIsProfileOpen(true)}
      >
        <User className="h-4 w-4" />
      </Button>
      
      <div className="hidden md:block">
        <SidebarTrigger />
      </div>
      
      <div className="flex-1 flex items-center space-x-2 md:space-x-4">
        <div ref={searchContainerRef} className="relative max-w-md flex-1">
          <Search className="absolute left-2 md:left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4 z-10" />
          <Input
            placeholder="搜尋股票代碼或關鍵字"
            className="pl-8 md:pl-10 text-sm md:text-base h-9 md:h-10"
            value={searchQuery}
            onChange={handleSearchChange}
            onFocus={() => {
              if (searchQuery.trim()) {
                setIsDropdownOpen(true);
              }
            }}
          />
          {isDropdownOpen && (
            <SearchDropdown
              results={searchResults || []}
              isLoading={isLoading}
              query={searchQuery}
              onClose={handleCloseDropdown}
            />
          )}
        </div>
        
        <div className="hidden md:block">
          <h1 className="text-lg font-semibold text-foreground">首頁大盤</h1>
        </div>
      </div>

      <div className="flex items-center space-x-1 md:space-x-2">
        <Button 
          variant="ghost" 
          size="icon"
          className="touch-target"
          onClick={() => navigate("/notifications")}
        >
          <Bell className="h-4 w-4" />
        </Button>
      </div>

      {/* Profile Sidebar */}
      <ProfileSidebar 
        isOpen={isProfileOpen} 
        onClose={() => setIsProfileOpen(false)} 
      />
    </header>
  );
}

