import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface NewsItem {
  title: string;
  url: string;
  publishedDate: string;
  site: string;
}

export function NewsTicker() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const apiKey = import.meta.env.VITE_FMP_API_KEY;
        if (!apiKey) {
          console.error("FMP API key not found");
          // 使用預設新聞作為 fallback
          setNews([
            {
              title: "聯儲局主席鮑威爾:就業增長似乎過於疲軟,難以維持失業率穩定,市場預期降息時程可能提前",
              url: "/news",
              publishedDate: new Date().toISOString(),
              site: "Market News"
            },
            {
              title: "聯儲局減息路徑分歧加劇:鮑曼警告已「落後於形勢」,古爾斯比呼籲謹慎行事,市場波動加劇",
              url: "/news",
              publishedDate: new Date().toISOString(),
              site: "Market News"
            }
          ]);
          setLoading(false);
          return;
        }

        // 使用 FMP API 獲取一般市場新聞
        const response = await fetch(
          `https://financialmodelingprep.com/api/v3/stock_news?limit=5&apikey=${apiKey}`
        );
        
        if (!response.ok) {
          throw new Error("Failed to fetch news");
        }

        const data = await response.json();
        
        // 轉換 API 資料格式
        const formattedNews = data.slice(0, 2).map((item: any) => ({
          title: item.title,
          url: item.url, // 這裡保留原始 URL，但在點擊時我們會導航到內部新聞頁面
          publishedDate: item.publishedDate,
          site: item.site
        }));

        setNews(formattedNews);
      } catch (error) {
        console.error("Error fetching news:", error);
        // 發生錯誤時使用預設新聞
        setNews([
          {
            title: "聯儲局主席鮑威爾:就業增長似乎過於疲軟,難以維持失業率穩定,市場預期降息時程可能提前",
            url: "/news",
            publishedDate: new Date().toISOString(),
            site: "Market News"
          },
          {
            title: "聯儲局減息路徑分歧加劇:鮑曼警告已「落後於形勢」,古爾斯比呼籲謹慎行事,市場波動加劇",
            url: "/news",
            publishedDate: new Date().toISOString(),
            site: "Market News"
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  const handleNewsClick = (url: string) => {
    // 如果是外部連結，在新分頁開啟
    if (url.startsWith('http')) {
      window.open(url, '_blank');
    } else {
      // 否則導航到內部新聞頁面
      navigate('/news');
    }
  };

  if (loading) {
    return (
      <div className="mb-2 space-y-0.5 animate-pulse">
        <div className="bg-gray-100 h-8 rounded-md"></div>
        <div className="bg-gray-100 h-8 rounded-md"></div>
      </div>
    );
  }

  return (
    <div className="mb-2">
      <div className="space-y-0.5">
        {news.map((item, index) => (
          <div 
            key={index}
            className="bg-gray-50 rounded-md px-3 py-1.5 cursor-pointer hover:bg-gray-100 transition-colors"
            onClick={() => handleNewsClick(item.url)}
          >
            <div className="flex items-center gap-2">
              <div className="text-gray-500 flex-shrink-0">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
                </svg>
              </div>
              <div className="flex-1 text-sm text-gray-700 truncate">
                {item.title}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
