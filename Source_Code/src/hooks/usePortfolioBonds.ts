import { useState, useEffect } from 'react';

// 債券介面定義
export interface Bond {
  id: string;                    // 唯一識別碼
  issuer: string;                // 發行者（例如：台積電、美國）
  rating: string;                // 信用評級（例如：AA+、AAA）
  isinCode: string;              // ISIN Code
  marketValue: number;           // 現值
  cost: number;                  // 成本
  couponRate: number;            // 票息（百分比）
}

// 帶有計算屬性的債券介面
export interface BondWithGain extends Bond {
  gain: number;                  // 損益（marketValue - cost）
  gainPercent: number;           // 損益率（gain / cost * 100）
}

const STORAGE_KEY = 'portfolio_bonds';

// 從 localStorage 讀取債券
const loadBondsFromStorage = (): Bond[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Failed to load bonds from localStorage:', error);
  }
  return [];
};

// 儲存債券到 localStorage
const saveBondsToStorage = (bonds: Bond[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bonds));
  } catch (error) {
    console.error('Failed to save bonds to localStorage:', error);
  }
};

// 生成唯一 ID
const generateId = () => {
  return `bond_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export function usePortfolioBonds() {
  const [bonds, setBonds] = useState<Bond[]>(() => loadBondsFromStorage());

  // 當 bonds 改變時，儲存到 localStorage
  useEffect(() => {
    saveBondsToStorage(bonds);
  }, [bonds]);

  // 計算損益的債券列表
  const bondsWithGain: BondWithGain[] = bonds.map(bond => {
    const gain = bond.marketValue - bond.cost;
    const gainPercent = bond.cost > 0 ? (gain / bond.cost) * 100 : 0;
    return {
      ...bond,
      gain,
      gainPercent
    };
  });

  // 計算總計
  const totalMarketValue = bonds.reduce((sum, bond) => sum + bond.marketValue, 0);
  const totalCost = bonds.reduce((sum, bond) => sum + bond.cost, 0);
  const totalGain = totalMarketValue - totalCost;
  const totalGainPercent = totalCost > 0 ? (totalGain / totalCost) * 100 : 0;

  // 新增債券
  const addBond = (
    issuer: string,
    rating: string,
    isinCode: string,
    marketValue: number,
    cost: number,
    couponRate: number
  ) => {
    const newBond: Bond = {
      id: generateId(),
      issuer,
      rating,
      isinCode,
      marketValue,
      cost,
      couponRate
    };
    setBonds(prevBonds => [...prevBonds, newBond]);
  };

  // 更新債券
  const updateBond = (
    id: string,
    issuer: string,
    rating: string,
    isinCode: string,
    marketValue: number,
    cost: number,
    couponRate: number
  ) => {
    setBonds(prevBonds =>
      prevBonds.map(bond =>
        bond.id === id
          ? { ...bond, issuer, rating, isinCode, marketValue, cost, couponRate }
          : bond
      )
    );
  };

  // 刪除債券
  const removeBond = (id: string) => {
    setBonds(prevBonds => prevBonds.filter(bond => bond.id !== id));
  };

  return {
    bonds: bondsWithGain,
    totalMarketValue,
    totalCost,
    totalGain,
    totalGainPercent,
    addBond,
    updateBond,
    removeBond
  };
}
