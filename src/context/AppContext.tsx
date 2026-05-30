'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';

interface AppContextType {
  hasPaid: boolean;
  showPaywall: boolean;
  showAddExpense: boolean;
  isSyncing: boolean;
  setHasPaid: (v: boolean) => void;
  setShowPaywall: (v: boolean) => void;
  setShowAddExpense: (v: boolean) => void;
  triggerSync: () => void;
  handlePay: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [hasPaid, setHasPaid] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const triggerSync = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 1800);
  };

  const handlePay = () => {
    setHasPaid(true);
    setShowPaywall(false);
  };

  return (
    <AppContext.Provider
      value={{
        hasPaid,
        showPaywall,
        showAddExpense,
        isSyncing,
        setHasPaid,
        setShowPaywall,
        setShowAddExpense,
        triggerSync,
        handlePay,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
