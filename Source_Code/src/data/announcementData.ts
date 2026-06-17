export interface AnnouncementItem {
  id: string;
  type: 'dividend' | 'earnings' | 'stockSplit';
  ticker: string;
  companyName: string;
  date: string;
  exDate?: string;
  announceDate?: string;
  recordDate?: string;
  dividendAmount?: number;
  splitRatio?: string;
  currency?: string;
}

export const mockAnnouncementData: AnnouncementItem[] = [
  // 2025/08/19
  {
    id: "div_001",
    type: "dividend",
    ticker: "AAPL",
    companyName: "Apple Inc",
    date: "2025/08/19",
    exDate: "2025/08/20",
    dividendAmount: 0.24,
    currency: "USD"
  },
  {
    id: "div_002",
    type: "dividend",
    ticker: "MSFT",
    companyName: "Microsoft Corp",
    date: "2025/08/19",
    exDate: "2025/08/21",
    dividendAmount: 0.83,
    currency: "USD"
  },
  {
    id: "div_003",
    type: "dividend",
    ticker: "JPM",
    companyName: "JPMorgan Chase & Co",
    date: "2025/08/19",
    exDate: "2025/08/22",
    dividendAmount: 1.15,
    currency: "USD"
  },
  {
    id: "earn_001",
    type: "earnings",
    ticker: "NVDA",
    companyName: "NVIDIA Corp",
    date: "2025/08/19"
  },
  {
    id: "earn_002",
    type: "earnings",
    ticker: "GOOGL",
    companyName: "Alphabet Inc Class A",
    date: "2025/08/19"
  },
  {
    id: "earn_003",
    type: "earnings",
    ticker: "META",
    companyName: "Meta Platforms Inc",
    date: "2025/08/19"
  },
  {
    id: "split_001",
    type: "stockSplit",
    ticker: "TSLA",
    companyName: "Tesla Inc",
    date: "2025/08/19",
    splitRatio: "3:1"
  },
  {
    id: "split_002",
    type: "stockSplit",
    ticker: "AMZN",
    companyName: "Amazon.com Inc",
    date: "2025/08/19",
    splitRatio: "20:1"
  },
  // 2025/08/18
  {
    id: "div_004",
    type: "dividend",
    ticker: "KO",
    companyName: "The Coca-Cola Company",
    date: "2025/08/18",
    exDate: "2025/08/19",
    dividendAmount: 0.48,
    currency: "USD"
  },
  {
    id: "div_005",
    type: "dividend",
    ticker: "PG",
    companyName: "Procter & Gamble Co",
    date: "2025/08/18",
    exDate: "2025/08/20",
    dividendAmount: 0.9533,
    currency: "USD"
  },
  {
    id: "earn_004",
    type: "earnings",
    ticker: "NFLX",
    companyName: "Netflix Inc",
    date: "2025/08/18"
  },
  {
    id: "earn_005",
    type: "earnings",
    ticker: "AMD",
    companyName: "Advanced Micro Devices Inc",
    date: "2025/08/18"
  },
  // 2025/08/17
  {
    id: "div_006",
    type: "dividend",
    ticker: "JNJ",
    companyName: "Johnson & Johnson",
    date: "2025/08/17",
    exDate: "2025/08/18",
    dividendAmount: 1.19,
    currency: "USD"
  },
  {
    id: "earn_006",
    type: "earnings",
    ticker: "AVGO",
    companyName: "Broadcom Inc",
    date: "2025/08/17"
  },
  {
    id: "split_003",
    type: "stockSplit",
    ticker: "COST",
    companyName: "Costco Wholesale Corp",
    date: "2025/08/17",
    splitRatio: "2:1"
  }
];


export const getAnnouncementTypeLabel = (type: AnnouncementItem['type']): string => {
  switch (type) {
    case 'dividend':
      return '除息';
    case 'earnings':
      return '財報公布';
    case 'stockSplit':
      return '股票分割';
    default:
      return '';
  }
};

export const getAnnouncementTypeColor = (type: AnnouncementItem['type']): string => {
  switch (type) {
    case 'dividend':
      return 'text-orange-600 dark:text-orange-400';
    case 'earnings':
      return 'text-primary';
    case 'stockSplit':
      return 'text-purple-600 dark:text-purple-400';
    default:
      return 'text-muted-foreground';
  }
};