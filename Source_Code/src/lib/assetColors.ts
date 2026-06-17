export const DEFAULT_ASSET_COLORS = {
  stock: '#3B82F6',
  bond: '#10B981',
  structured: '#8B5CF6',
};

export const ASSET_LABELS = {
  stock: '股票',
  bond: '債券',
  structured: '結構債',
};

export const ASSET_COLOR_STORAGE_KEY = 'assetAllocationColors';

// 股票市場顏色
export const DEFAULT_STOCK_MARKET_COLORS: Record<string, string> = {
  TW: '#3B82F6',   // 藍色
  US: '#10B981',   // 綠色
  HK: '#F59E0B',   // 橙色
  CN: '#EF4444',   // 紅色
  JP: '#8B5CF6',   // 紫色
};

// 債券類型顏色
export const DEFAULT_BOND_TYPE_COLORS: Record<string, string> = {
  government: '#3B82F6',       // 藍色
  corporate: '#10B981',        // 綠色
  municipal: '#F59E0B',        // 橙色
  high_yield: '#EF4444',       // 紅色
  financial: '#8B5CF6',        // 紫色
  convertible: '#EC4899',      // 粉紅色
  floating_rate: '#14B8A6',    // 青色
  inflation_linked: '#F97316', // 深橙色
  emerging_market: '#06B6D4',  // 淺藍色
  esg: '#22C55E',              // 亮綠色（代表環保）
  callable: '#A855F7',         // 淺紫色
};

// 結構債產品類型顏色
export const DEFAULT_STRUCTURED_PRODUCT_COLORS: Record<string, string> = {
  FCN: '#3B82F6',              // 藍色
  ELN: '#10B981',              // 綠色
  Autocall: '#F59E0B',         // 橙色
  ReverseConvertible: '#EF4444', // 紅色 - 風險較高的產品
  IndexLinked: '#06B6D4',      // 淺藍色 - 指數關聯
  BulletNote: '#8B5CF6',       // 紫色 - 固定收益特性
  Other: '#6B7280',            // 灰色
};

export const STOCK_MARKET_COLOR_STORAGE_KEY = 'stockMarketColors';
export const BOND_TYPE_COLOR_STORAGE_KEY = 'bondTypeColors';
export const STRUCTURED_PRODUCT_COLOR_STORAGE_KEY = 'structuredProductColors';

export const getAssetColors = (): typeof DEFAULT_ASSET_COLORS => {
  if (typeof window === 'undefined') return DEFAULT_ASSET_COLORS;
  
  const saved = localStorage.getItem(ASSET_COLOR_STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      return DEFAULT_ASSET_COLORS;
    }
  }
  return DEFAULT_ASSET_COLORS;
};

export const getStructuredProductColors = (): Record<string, string> => {
  if (typeof window === 'undefined') return DEFAULT_STRUCTURED_PRODUCT_COLORS;
  
  const saved = localStorage.getItem(STRUCTURED_PRODUCT_COLOR_STORAGE_KEY);
  if (saved) {
    try {
      return { ...DEFAULT_STRUCTURED_PRODUCT_COLORS, ...JSON.parse(saved) };
    } catch {
      return DEFAULT_STRUCTURED_PRODUCT_COLORS;
    }
  }
  return DEFAULT_STRUCTURED_PRODUCT_COLORS;
};

export const getTypeBadgeStyle = (type: string) => {
  const colors = getAssetColors();
  const colorMap: Record<string, string> = {
    stock: colors.stock,
    bond: colors.bond,
    structured: colors.structured,
  };
  
  const color = colorMap[type] || colors.structured;
  
  return {
    backgroundColor: `${color}20`,
    color: color,
    borderColor: `${color}40`,
  };
};
