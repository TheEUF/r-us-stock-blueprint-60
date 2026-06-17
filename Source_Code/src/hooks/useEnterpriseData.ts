/**
 * useEnterpriseData Hook
 * 使用 React Query 管理企業價值和機構持股資料的狀態
 */

import { useQuery } from '@tanstack/react-query';
import { 
  getEnterpriseValue, 
  getInstitutionalOwnershipPercentage,
  getThreeMonthAvgVolume,
  type EnterpriseValue 
} from '@/services/enterpriseValueService';

/**
 * 使用企業價值的 Hook
 * @param symbol 股票代號
 * @param enabled 是否啟用查詢(預設為 true)
 * @returns React Query 查詢結果
 */
export function useEnterpriseValue(symbol: string, enabled: boolean = true) {
  return useQuery<EnterpriseValue | null>({
    queryKey: ['enterpriseValue', symbol],
    queryFn: () => getEnterpriseValue(symbol),
    enabled: enabled && !!symbol,
    staleTime: 3600000, // 1 小時內的資料視為新鮮
    gcTime: 7200000, // 2 小時後清除快取
    refetchOnWindowFocus: false, // 企業價值不需要頻繁更新
  });
}

/**
 * 使用機構投資人持股比例的 Hook
 * @param symbol 股票代號
 * @param sharesOutstanding 在外流通股數
 * @param enabled 是否啟用查詢(預設為 true)
 * @returns React Query 查詢結果
 */
export function useInstitutionalOwnership(
  symbol: string, 
  sharesOutstanding: number,
  enabled: boolean = true
) {
  return useQuery<number>({
    queryKey: ['institutionalOwnership', symbol],
    queryFn: () => getInstitutionalOwnershipPercentage(symbol, sharesOutstanding),
    enabled: enabled && !!symbol && sharesOutstanding > 0,
    staleTime: 3600000, // 1 小時內的資料視為新鮮
    gcTime: 7200000, // 2 小時後清除快取
    refetchOnWindowFocus: false, // 機構持股不需要頻繁更新
  });
}

/**
 * 使用 3 個月平均成交量的 Hook
 * @param symbol 股票代號
 * @param enabled 是否啟用查詢(預設為 true)
 * @returns React Query 查詢結果
 */
export function useThreeMonthAvgVolume(symbol: string, enabled: boolean = true) {
  return useQuery<number>({
    queryKey: ['threeMonthAvgVolume', symbol],
    queryFn: () => getThreeMonthAvgVolume(symbol),
    enabled: enabled && !!symbol,
    staleTime: 3600000, // 1 小時內的資料視為新鮮
    gcTime: 7200000, // 2 小時後清除快取
    refetchOnWindowFocus: false, // 歷史資料不需要頻繁更新
  });
}

