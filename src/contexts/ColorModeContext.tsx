import React, { createContext, useContext, useState, useEffect } from 'react';

export type ColorMode = 'taiwan' | 'us';

interface ColorModeContextType {
  colorMode: ColorMode;
  setColorMode: (mode: ColorMode) => void;
  getColorClass: (value: number) => string;
  getStockColorClass: (isPositive: boolean) => string;
  getStockColor: (isPositive: boolean) => string;
}

const ColorModeContext = createContext<ColorModeContextType | undefined>(undefined);

const COLOR_MODE_KEY = 'stock-color-mode';

export function ColorModeProvider({ children }: { children: React.ReactNode }) {
  const [colorMode, setColorModeState] = useState<ColorMode>(() => {
    // 從 localStorage 讀取設定，預設為台股模式
    const saved = localStorage.getItem(COLOR_MODE_KEY);
    return (saved as ColorMode) || 'taiwan';
  });

  useEffect(() => {
    // 儲存到 localStorage
    localStorage.setItem(COLOR_MODE_KEY, colorMode);
  }, [colorMode]);

  const setColorMode = (mode: ColorMode) => {
    setColorModeState(mode);
  };

  const getColorClass = (value: number): string => {
    if (colorMode === 'taiwan') {
      // 台股模式：漲=紅色，跌=綠色
      return value >= 0 ? 'text-success' : 'text-destructive';
    } else {
      // 美股模式：漲=綠色，跌=紅色
      return value >= 0 ? 'text-green-600' : 'text-red-600';
    }
  };

  const getStockColorClass = (isPositive: boolean): string => {
    if (colorMode === 'taiwan') {
      // 台股模式：漲=紅色，跌=綠色
      return isPositive ? 'text-[#E74C3C]' : 'text-[#27AE60]';
    } else {
      // 美股模式：漲=綠色，跌=紅色
      return isPositive ? 'text-[#27AE60]' : 'text-[#E74C3C]';
    }
  };

  const getStockColor = (isPositive: boolean): string => {
    if (colorMode === 'taiwan') {
      // 台股模式：漲=紅色，跌=綠色
      return isPositive ? '#E74C3C' : '#27AE60';
    } else {
      // 美股模式：漲=綠色，跌=紅色
      return isPositive ? '#27AE60' : '#E74C3C';
    }
  };

  return (
    <ColorModeContext.Provider value={{ colorMode, setColorMode, getColorClass, getStockColorClass, getStockColor }}>
      {children}
    </ColorModeContext.Provider>
  );
}

export function useColorMode() {
  const context = useContext(ColorModeContext);
  if (context === undefined) {
    throw new Error('useColorMode must be used within a ColorModeProvider');
  }
  return context;
}
