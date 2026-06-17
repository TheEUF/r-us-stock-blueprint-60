/**
 * 基本資料分頁組件
 * 顯示公司簡介和價量資料
 */

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useEnterpriseValue, useInstitutionalOwnership, useThreeMonthAvgVolume } from '@/hooks/useEnterpriseData';
import type { StockDetail } from '@/services/stockQuoteService';

interface BasicInfoContentProps {
  stockDetail: StockDetail;
}

const BasicInfoContent: React.FC<BasicInfoContentProps> = ({ stockDetail }) => {
  // 取得企業價值
  const { data: enterpriseValue } = useEnterpriseValue(stockDetail.symbol);
  
  // 取得機構投資人持股比例
  const { data: institutionalOwnership } = useInstitutionalOwnership(
    stockDetail.symbol, 
    stockDetail.sharesOutstanding
  );
  
  // 取得 3 個月平均成交量
  const { data: threeMonthAvgVolume } = useThreeMonthAvgVolume(stockDetail.symbol);
  
  // 格式化數字為千分位
  const formatNumber = (num: number | undefined): string => {
    if (!num && num !== 0) return '--';
    return num.toLocaleString('en-US');
  };

  // 格式化價格
  const formatPrice = (num: number | undefined): string => {
    if (!num && num !== 0) return '--';
    return `$${num.toFixed(2)}`;
  };

  // 格式化百分比
  const formatPercent = (num: number | undefined): string => {
    if (!num && num !== 0) return '--';
    return `${num.toFixed(2)}%`;
  };

  // 格式化市值/企業價值
  const formatLargeNumber = (num: number | undefined): string => {
    if (!num && num !== 0) return '--';
    
    if (num >= 1_000_000_000_000) {
      return `$${(num / 1_000_000_000_000).toFixed(2)}T`;
    } else if (num >= 1_000_000_000) {
      return `$${(num / 1_000_000_000).toFixed(2)}B`;
    } else if (num >= 1_000_000) {
      return `$${(num / 1_000_000).toFixed(2)}M`;
    }
    return `$${num.toFixed(2)}`;
  };

  // 計算股息率
  const calculateDividendYield = (): string => {
    if (!stockDetail.lastDiv || !stockDetail.price) return '--';
    const yieldPercent = (stockDetail.lastDiv / stockDetail.price) * 100;
    return formatPercent(yieldPercent);
  };

  // 計算在外流通股數百分比（假設流通股 = 總股本）
  const calculateFloatPercentage = (): string => {
    // 由於 FMP API 沒有提供總股本資料，這裡假設流通股 = 總股本，百分比為 100%
    return '100.00%';
  };

  // 資訊行組件
  const InfoRow = ({ 
    label, 
    value, 
    valueClassName = "" 
  }: { 
    label: string; 
    value: string | number; 
    valueClassName?: string;
  }) => (
    <div className="flex justify-between items-center py-3 border-b border-gray-100 last:border-b-0">
      <span className="text-sm text-gray-600">{label}</span>
      <span className={`text-sm font-medium text-gray-900 ${valueClassName}`}>
        {value}
      </span>
    </div>
  );

  return (
    <div className="space-y-6 p-4">
      {/* 公司簡介區塊 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">公司簡介</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <InfoRow label="公司名稱" value={stockDetail.name || '--'} />
          <InfoRow label="產業分類" value={stockDetail.industry || '--'} />
          
          {/* 公司介紹 */}
          <div className="pt-3 border-t border-gray-100">
            <p className="text-sm text-gray-600 mb-2">公司介紹</p>
            <p className="text-sm text-gray-700 leading-relaxed">
              {stockDetail.description || '暫無公司介紹'}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* 價量資料區塊 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">價量資料</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
            {/* 左欄 */}
            <div className="space-y-0">
              <InfoRow label="昨收價" value={formatPrice(stockDetail.previousClose)} />
              <InfoRow label="成交量加權平均價" value="--" />
              <InfoRow label="開盤價" value={formatPrice(stockDetail.open)} />
              <InfoRow 
                label="52週高/低價" 
                value={`$${stockDetail.week52High} / $${stockDetail.week52Low}`} 
              />
              <InfoRow 
                label="本益比" 
                value={stockDetail.pe || '--'} 
              />
              <InfoRow 
                label="企業價值" 
                value={formatLargeNumber(enterpriseValue?.enterpriseValue)} 
              />
              <InfoRow 
                label="3個月平均日均量" 
                value={formatNumber(threeMonthAvgVolume)} 
              />
              <InfoRow 
                label="機構投資人持有比例" 
                value={formatPercent(institutionalOwnership)} 
              />
            </div>

            {/* 右欄 */}
            <div className="space-y-0 mt-4 md:mt-0">
              <InfoRow 
                label="成交量/平均量" 
                value={`${formatNumber(stockDetail.volume)} / ${formatNumber(stockDetail.avgVolume)}`} 
              />
              <InfoRow 
                label="前日高/低價" 
                value={`${formatPrice(stockDetail.dayHigh)} / ${formatPrice(stockDetail.dayLow)}`} 
              />
              <InfoRow 
                label="1年BETA值" 
                value={stockDetail.beta ? stockDetail.beta.toFixed(2) : '--'} 
              />
              <InfoRow label="市值" value={stockDetail.marketCap || '--'} />
              <InfoRow label="平均日均量" value={formatNumber(stockDetail.avgVolume)} />
              <InfoRow 
                label="在外流通股數/百分比" 
                value={`${formatNumber(stockDetail.sharesOutstanding)} / ${calculateFloatPercentage()}`} 
              />
              <InfoRow label="股息率(稅前)" value={calculateDividendYield()} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 其他資訊 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">其他資訊</CardTitle>
        </CardHeader>
        <CardContent className="space-y-0">
          <InfoRow label="交易所" value={stockDetail.exchange || '--'} />
          <InfoRow label="產業類別" value={stockDetail.sector || '--'} />
          <InfoRow label="國家" value="US" />
          <InfoRow label="員工數" value={stockDetail.employees || '--'} />
          <InfoRow label="CEO" value={stockDetail.ceo || '--'} />
          <InfoRow 
            label="網站" 
            value={stockDetail.website ? (
              <a 
                href={stockDetail.website} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                {stockDetail.website}
              </a>
            ) : '--'} 
          />
          <InfoRow label="上市日期" value={stockDetail.ipoDate || '--'} />
        </CardContent>
      </Card>
    </div>
  );
};

export default BasicInfoContent;

