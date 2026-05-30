'use client';

import type { ReactNode } from 'react';
import { AppProvider, useApp } from '@/context/AppContext';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import PaywallModal from '@/components/modals/PaywallModal';
import AddExpenseModal from '@/components/modals/AddExpenseModal';

function ShellInner({ children }: { children: ReactNode }) {
  const { showPaywall, setShowPaywall, showAddExpense, setShowAddExpense, handlePay } = useApp();

  return (
    <div className="shell">
      <Sidebar />
      <div className="main">
        <Topbar />
        <div className="content">{children}</div>
      </div>

      {showPaywall && (
        <PaywallModal onPay={handlePay} onClose={() => setShowPaywall(false)} />
      )}
      {showAddExpense && (
        <AddExpenseModal onClose={() => setShowAddExpense(false)} />
      )}
    </div>
  );
}

export default function DashboardShell({ children }: { children: ReactNode }) {
  return (
    <AppProvider>
      <ShellInner>{children}</ShellInner>
    </AppProvider>
  );
}
