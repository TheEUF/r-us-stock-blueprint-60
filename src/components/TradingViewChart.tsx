/**
 * TradingView Advanced Chart Widget 元件
 * 使用 TradingView 提供的免費圖表 Widget
 */

import { useEffect, useRef, memo } from 'react';

interface TradingViewChartProps {
  symbol: string; // 股票代號,例如: "AAPL"
  exchange?: string; // 交易所,例如: "NASDAQ", "NYSE", "AMEX"
  theme?: 'light' | 'dark';
  interval?: string; // 時間間隔,例如: "D" (日線), "W" (週線), "M" (月線)
  height?: number | string;
  width?: number | string;
}

// 使用 memo 避免不必要的重新渲染
export const TradingViewChart = memo(function TradingViewChart({
  symbol,
  exchange,
  theme = 'light',
  interval = 'D',
  height = 500,
  width = '100%'
}: TradingViewChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 根據交易所設定 symbol 格式
    const tvSymbol = exchange ? `${exchange}:${symbol}` : symbol;
    
    // 清除舊的 widget
    if (containerRef.current) {
      containerRef.current.innerHTML = '';
    }

    // 建立 TradingView widget
    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.type = 'text/javascript';
    script.async = true;
    
    // Widget 配置
    script.innerHTML = JSON.stringify({
      autosize: false,
      symbol: tvSymbol,
      interval: interval,
      timezone: 'Etc/UTC',
      theme: theme,
      style: '1', // 蠟燭圖
      locale: 'zh_TW',
      backgroundColor: theme === 'light' ? '#ffffff' : '#1E1E1E',
      gridColor: theme === 'light' ? 'rgba(46, 46, 46, 0.06)' : 'rgba(255, 255, 255, 0.06)',
      allow_symbol_change: true,
      save_image: true,
      calendar: false,
      hide_side_toolbar: true,
      hide_top_toolbar: false,
      hide_legend: false,
      hide_volume: false,
      support_host: 'https://www.tradingview.com',
      width: typeof width === 'number' ? width : undefined,
      height: typeof height === 'number' ? height : undefined,
      // 台灣模式：上漲 = 紅色，下跌 = 綠色
      // 注意：TradingView 的 upColor/downColor 是指收盤價高於/低於開盤價，不是漲跌幅
      // 所以需要交換顏色
      overrides: {
        'mainSeriesProperties.candleStyle.upColor': '#E74C3C',        // 收 > 開 = 紅色
        'mainSeriesProperties.candleStyle.downColor': '#27AE60',      // 收 < 開 = 綠色
        'mainSeriesProperties.candleStyle.borderUpColor': '#E74C3C',
        'mainSeriesProperties.candleStyle.borderDownColor': '#27AE60',
        'mainSeriesProperties.candleStyle.wickUpColor': '#E74C3C',
        'mainSeriesProperties.candleStyle.wickDownColor': '#27AE60',
      },
    });

    // 建立 widget 容器
    const widgetContainer = document.createElement('div');
    widgetContainer.className = 'tradingview-widget-container__widget';
    widgetContainer.style.height = typeof height === 'number' ? `${height}px` : `${height}`;
    widgetContainer.style.width = typeof width === 'number' ? `${width}px` : `${width}`;

    if (containerRef.current) {
      containerRef.current.appendChild(widgetContainer);
      containerRef.current.appendChild(script);
    }

    // 清理函數：組件卸載時清理
    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [symbol, exchange]); // 只在 symbol 或 exchange 改變時重新建立

  return (
    <div 
      ref={containerRef}
      className="tradingview-widget-container"
      style={{
        height: typeof height === 'number' ? `${height}px` : height,
        width: typeof width === 'number' ? `${width}px` : width
      }}
    />
  );
}, (prevProps, nextProps) => {
  // 自定義比較函數：只有 symbol 或 exchange 改變時才重新渲染
  return prevProps.symbol === nextProps.symbol && 
         prevProps.exchange === nextProps.exchange;
});
