import React, { createContext, useContext, useState, ReactNode } from 'react';

interface PageState {
  selectedMonth?: number;
  scrollPosition?: number;
  selectedFilter?: string;
  selectedCategory?: string;
  selectedIndustry?: string;
  [key: string]: any;
}

interface NavigationState {
  from?: string;
  state?: PageState;
}

interface NavigationContextType {
  navigationState: NavigationState;
  setNavigationState: (state: NavigationState) => void;
  savePageState: (from: string, state: PageState) => void;
  getPageState: (page: string) => PageState | undefined;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [navigationState, setNavigationState] = useState<NavigationState>({});
  const [pageStates, setPageStates] = useState<Record<string, PageState>>({});

  const savePageState = (from: string, state: PageState) => {
    setPageStates(prev => ({
      ...prev,
      [from]: state
    }));
    setNavigationState({ from, state });
  };

  const getPageState = (page: string) => {
    return pageStates[page];
  };

  return (
    <NavigationContext.Provider value={{ navigationState, setNavigationState, savePageState, getPageState }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within NavigationProvider');
  }
  return context;
}


