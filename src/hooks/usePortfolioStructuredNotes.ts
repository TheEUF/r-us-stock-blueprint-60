import { useState, useEffect } from 'react';

export interface StructuredNote {
  id: string;
  name: string;
  underlyings: string[]; // 掛鉤標的
  strikeLevel: number; // Strike 水平 (%)
  koLevel: number; // KO 水平 (%)
  kiLevel: number; // KI 水平 (%)
  notional: number; // 名目本金
  issueDate: string; // 發行日
  maturity: string; // 到期日
  barrierType: string; // 障礙類型 (EKI, KI, etc.)
  callFeature: string; // Call 設計
  worstOfPrice: number; // Worst-of 槓桿即時價 (%)
  distanceToKI: number; // 距 KI% 
  distanceToKO: number; // 距 KO%
  coupon: number; // 票息 (%)
  currentValue: number; // 現值
  cost: number; // 成本
  couponHistory: Array<{ date: string; amount: number }>; // 配息記錄
}

const STORAGE_KEY = 'portfolio_structured_notes';

export const usePortfolioStructuredNotes = () => {
  const [structuredNotes, setStructuredNotes] = useState<StructuredNote[]>([]);

  // 從 localStorage 載入資料
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setStructuredNotes(JSON.parse(stored));
      } catch (error) {
        console.error('Failed to parse structured notes from localStorage:', error);
      }
    }
  }, []);

  // 儲存到 localStorage
  const saveToStorage = (notes: StructuredNote[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    setStructuredNotes(notes);
  };

  // 新增結構債
  const addStructuredNote = (note: Omit<StructuredNote, 'id'>) => {
    const newNote: StructuredNote = {
      ...note,
      id: Date.now().toString(),
    };
    saveToStorage([...structuredNotes, newNote]);
  };

  // 更新結構債
  const updateStructuredNote = (id: string, updates: Partial<StructuredNote>) => {
    const updated = structuredNotes.map(note =>
      note.id === id ? { ...note, ...updates } : note
    );
    saveToStorage(updated);
  };

  // 刪除結構債
  const deleteStructuredNote = (id: string) => {
    const filtered = structuredNotes.filter(note => note.id !== id);
    saveToStorage(filtered);
  };

  // 計算總計
  const totalCurrentValue = structuredNotes.reduce((sum, note) => sum + note.currentValue, 0);
  const totalCost = structuredNotes.reduce((sum, note) => sum + note.cost, 0);
  const totalProfitLoss = totalCurrentValue - totalCost;
  const totalProfitLossPercent = totalCost > 0 ? (totalProfitLoss / totalCost) * 100 : 0;

  return {
    structuredNotes,
    addStructuredNote,
    updateStructuredNote,
    deleteStructuredNote,
    totalCurrentValue,
    totalCost,
    totalProfitLoss,
    totalProfitLossPercent,
  };
};
