import { Home, Star, PieChart, BarChart3, Newspaper } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";

const items = [
  { title: "主頁", url: "/", icon: Home },
  { title: "自選", url: "/watchlist", icon: Star },
  { title: "庫存", url: "/portfolio", icon: PieChart },
  { title: "策略", url: "/strategies", icon: BarChart3 },
  { title: "資訊", url: "/news", icon: Newspaper },
];

export function BottomNavigation() {
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path: string) => {
    return currentPath === path;
  };

  // 在個股報價頁、搜尋頁隱藏底部導航
  const shouldHide = currentPath.startsWith('/stock/') || currentPath === '/search';
  
  if (shouldHide) {
    return null;
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background border-t border-border md:hidden shadow-lg">
      <div className="flex">
        {items.map((item) => (
          <NavLink
            key={item.title}
            to={item.url}
            className={`flex-1 flex flex-col items-center py-2.5 px-2 transition-colors ${
              isActive(item.url)
                ? "text-primary bg-primary/5"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <item.icon className="h-4 w-4 mb-1" />
            <span className="text-xs font-medium leading-tight">{item.title}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}