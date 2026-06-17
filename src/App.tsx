import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider } from "@/components/ui/sidebar";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Routes, Route } from "react-router-dom";
import { NavigationProvider } from "@/contexts/NavigationContext";
import { ColorModeProvider } from "@/contexts/ColorModeContext";
import Index from "./pages/Index";
import Watchlist from "./pages/Watchlist";
import Portfolio from "./pages/Portfolio";
import PortfolioV2 from "./pages/PortfolioV2";
import Strategies from "./pages/Strategies";
import News from "./pages/News";
import Profile from "./pages/Profile";
import ProfileEdit from "./pages/ProfileEdit";
import Settings from "./pages/Settings";
import ChangePassword from "./pages/ChangePassword";
import Notifications from "./pages/Notifications";
import StockDetail from "./pages/StockDetail";
import Search from "./pages/Search";
import FinancialCenter from "./pages/FinancialCenter";
import ProductDetail from "./pages/ProductDetail";
import HelpCenter from "./pages/HelpCenter";
import SubscriptionPage from "./pages/SubscriptionPage";
import PrivacyPage from "./pages/PrivacyPage";
import DisclaimerPage from "./pages/DisclaimerPage";
import NotFound from "./pages/NotFound";


const queryClient = new QueryClient();

const App = () => {
  console.log('App version: 2.0.1-deploy-test', new Date().toISOString());
  return (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <SidebarProvider>
        <ColorModeProvider>
          <NavigationProvider>
            <Toaster />
            <Sonner />
            <HashRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/watchlist" element={<Watchlist />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/portfolio-v2" element={<PortfolioV2 />} />
              <Route path="/strategies" element={<Strategies />} />
              <Route path="/financial-center" element={<FinancialCenter />} />
              <Route path="/product/:productId" element={<ProductDetail />} />
              <Route path="/news" element={<News />} />
              <Route path="/news/:id" element={<News />} />
              <Route path="/profile/edit" element={<ProfileEdit />} />
              <Route path="/profile/subscription" element={<SubscriptionPage />} />
              <Route path="/profile/privacy" element={<PrivacyPage />} />
              <Route path="/profile/disclaimer" element={<DisclaimerPage />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/help-center" element={<HelpCenter />} />
              <Route path="/change-password" element={<ChangePassword />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/stock/:symbol" element={<StockDetail />} />
              <Route path="/search" element={<Search />} />

              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
            </HashRouter>
          </NavigationProvider>
        </ColorModeProvider>
      </SidebarProvider>
    </TooltipProvider>
  </QueryClientProvider>
  );
};

export default App;
// Version: 2.0.0-deploy-test-$(date +%s)
