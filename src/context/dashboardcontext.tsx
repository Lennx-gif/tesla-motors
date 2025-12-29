import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { UserBalances } from '../types';

// Dashboard Context Type
interface DashboardContextType {
  balances: UserBalances;
  updateBalances: (balances: UserBalances) => void;
  loading: boolean;
}

// Default Dashboard State
const defaultBalances: UserBalances = {
  whatsapp: 77200,
  deposit: 0,
  cashback: 0,
  account: 0,
  netEarnings: 170720,
};

// Create Context
export const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

// Dashboard Provider Props
interface DashboardProviderProps {
  children: ReactNode;
}

// Dashboard Provider Component
export const DashboardProvider: React.FC<DashboardProviderProps> = ({ children }) => {
  const [balances, setBalances] = useState<UserBalances>(defaultBalances);
  const [loading] = useState(false);

  const updateBalances = (newBalances: UserBalances) => {
    setBalances(newBalances);
  };

  // TODO: Implement actual API call in future tasks
  useEffect(() => {
    // Placeholder for future API integration
    // fetch('/api/dashboard').then(r => r.json()).then(setBalances)
  }, []);

  const value: DashboardContextType = {
    balances,
    updateBalances,
    loading,
  };

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
};

// Custom hook for using dashboard context
export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};