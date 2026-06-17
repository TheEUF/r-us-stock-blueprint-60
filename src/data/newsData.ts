export interface NewsItem {
  id: string;
  time: string;
  date: string;
  title: string;
  source: string;
  tickers: string[];
  url: string;
}

export const mockNewsData: NewsItem[] = [
  {
    id: "n1505",
    time: "15:05",
    date: "2025/08/19",
    title: "AI 伺服器需求續強，雲端供應鏈接單動能回升",
    source: "Bloomberg",
    tickers: ["NVDA", "AMD", "AVGO"],
    url: "https://example.com/news/n1505"
  },
  {
    id: "n1432",
    time: "14:32",
    date: "2025/08/19",
    title: "特斯拉擴大歐洲超充網路合作版圖",
    source: "Reuters",
    tickers: ["TSLA"],
    url: "https://example.com/news/n1432"
  },
  {
    id: "n1405",
    time: "14:05",
    date: "2025/08/19",
    title: "蘋果傳與面板供應商洽談新一代顯示技術合作",
    source: "Nikkei",
    tickers: ["AAPL"],
    url: "https://example.com/news/n1405"
  },
  {
    id: "n1348",
    time: "13:48",
    date: "2025/08/19",
    title: "微軟釋出企業 AI 安全新功能 聚焦資料防護",
    source: "The Verge",
    tickers: ["MSFT"],
    url: "https://example.com/news/n1348"
  },
  {
    id: "n1315",
    time: "13:15",
    date: "2025/08/19",
    title: "Google 雲端發表生成式 AI 方案 更新模型與計價",
    source: "Google News",
    tickers: ["GOOGL"],
    url: "https://example.com/news/n1315"
  },
  {
    id: "n1240",
    time: "12:40",
    date: "2025/08/19",
    title: "半導體設備訂單回溫 晶圓廠資本支出展望改善",
    source: "WSJ",
    tickers: ["ASML", "AMAT"],
    url: "https://example.com/news/n1240"
  },
  {
    id: "n1223",
    time: "12:23",
    date: "2025/08/19",
    title: "亞馬遜擴大物流自動化 內部測試機器人新產線",
    source: "CNBC",
    tickers: ["AMZN"],
    url: "https://example.com/news/n1223"
  },
  {
    id: "n1158",
    time: "11:58",
    date: "2025/08/19",
    title: "Netflix 訂閱成長報告將登場 市場關注廣告方案佈局",
    source: "Financial Times",
    tickers: ["NFLX"],
    url: "https://example.com/news/n1158"
  },
  {
    id: "n1120",
    time: "11:20",
    date: "2025/08/19",
    title: "Meta 擴建資料中心 以支援多模態 AI 研究",
    source: "TechCrunch",
    tickers: ["META"],
    url: "https://example.com/news/n1120"
  },
  {
    id: "n1045",
    time: "10:45",
    date: "2025/08/19",
    title: "博通宣布網通新品線 聚焦資料中心交換應用",
    source: "Bloomberg",
    tickers: ["AVGO"],
    url: "https://example.com/news/n1045"
  },
  {
    id: "n1012",
    time: "10:12",
    date: "2025/08/19",
    title: "台積供應鏈傳新訂單動能回流 高階製程需求穩健",
    source: "Nikkei",
    tickers: ["TSM", "AAPL", "NVDA"],
    url: "https://example.com/news/n1012"
  },
  {
    id: "n0950",
    time: "09:50",
    date: "2025/08/19",
    title: "Visa、Mastercard 跨境支付量成長 消費動能延續",
    source: "Reuters",
    tickers: ["V", "MA"],
    url: "https://example.com/news/n0950"
  },
  {
    id: "n0918",
    time: "09:18",
    date: "2025/08/19",
    title: "能源價格回檔 航空與運輸股早盤偏強",
    source: "MarketWatch",
    tickers: ["DAL", "UPS"],
    url: "https://example.com/news/n0918"
  },
  {
    id: "n0842",
    time: "08:42",
    date: "2025/08/19",
    title: "美零售數據即將公布 市場關注消費韌性",
    source: "Bloomberg",
    tickers: ["WMT", "COST", "AMZN"],
    url: "https://example.com/news/n0842"
  },
  {
    id: "n0805",
    time: "08:05",
    date: "2025/08/19",
    title: "盤前重點：期指小漲 科技股財報週揭序幕",
    source: "CNBC",
    tickers: ["AAPL", "MSFT", "NVDA"],
    url: "https://example.com/news/n0805"
  }
];
