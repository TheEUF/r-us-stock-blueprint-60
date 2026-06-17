/**
 * 顏色工具函數
 * 根據顏色模式返回對應的顏色類名
 */

export type ColorMode = 'taiwan' | 'us';

/**
 * 根據顏色模式和數值返回對應的顏色類名
 * @param value 數值（正數=上漲，負數=下跌）
 * @param colorMode 顏色模式（'taiwan' 或 'us'）
 * @returns Tailwind CSS 顏色類名
 */
export function getColorClass(value: number | null, colorMode: ColorMode): string {
  if (value === null) return 'text-gray-500';
  
  if (colorMode === 'taiwan') {
    // 台股模式：漲=紅色，跌=綠色
    return value >= 0 ? 'text-red-500' : 'text-green-500';
  } else {
    // 美股模式：漲=綠色，跌=紅色
    return value >= 0 ? 'text-green-500' : 'text-red-500';
  }
}

/**
 * 從 localStorage 讀取顏色模式
 * @returns 顏色模式（預設為 'taiwan'）
 */
export function getColorModeFromStorage(): ColorMode {
  const saved = localStorage.getItem('stock-color-mode');
  return (saved as ColorMode) || 'taiwan';
}
