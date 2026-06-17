import { useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PortfolioEnhanced } from "@/components/PortfolioEnhanced";
import { Search, Edit3, LayoutGrid } from "lucide-react";
export function WatchlistPortfolioContent() {
  const isMobile = useIsMobile();
  const [activeTab, setActiveTab] = useState("portfolio");
  const [searchQuery, setSearchQuery] = useState("");
  return <div className="min-h-full bg-background w-full max-w-full overflow-hidden flex flex-col">
      {/* Header with Search and Action Buttons */}
      

      {/* Tabs Navigation - 移除上方留白 */}
      <div className="bg-background border-b border-[#E0E0E0] px-3 py-2 w-full">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="bg-transparent h-9 p-0 gap-2 w-full">
            <TabsTrigger 
              value="portfolio" 
              className="h-9 px-4 rounded-full text-sm font-medium transition-all data-[state=active]:bg-[#333333] data-[state=active]:text-white data-[state=active]:font-semibold data-[state=inactive]:bg-[#F3F4F6] data-[state=inactive]:text-[#666666] data-[state=inactive]:font-normal"
            >
              庫存
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Tab Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        
        <TabsContent value="portfolio" className="mt-0 w-full">
          <div className="portfolio-wrapper w-full">
            <PortfolioEnhanced />
          </div>
        </TabsContent>
      </Tabs>
    </div>;
}