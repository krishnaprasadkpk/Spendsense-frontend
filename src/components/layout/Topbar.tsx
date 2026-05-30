'use client';

import { usePathname } from 'next/navigation';
import { Icons } from '@/components/icons';
import { useApp } from '@/context/AppContext';

const PAGE_TITLES: Record<string, string> = {
  dashboard:    'Overview',
  transactions: 'Transactions',
  insights:     'AI Insights',
  report:       'Weekly Report',
  upgrade:      'Upgrade',
};

function getTitle(pathname: string): string {
  const segment = pathname.split('/').filter(Boolean).pop() ?? 'dashboard';
  return PAGE_TITLES[segment] ?? 'Overview';
}

export default function Topbar() {
  const pathname = usePathname();
  const { isSyncing, triggerSync, setShowAddExpense } = useApp();

  return (
    <div className="topbar">
      <div className="topbar-title">{getTitle(pathname)}</div>
      <div className="topbar-actions">
        <button className="btn btn-ghost" onClick={triggerSync}>
          <span className={isSyncing ? 'spinning' : ''}><Icons.Refresh /></span>
          {isSyncing ? 'Syncing…' : 'Sync Gmail'}
        </button>
        <button className="btn btn-solid" onClick={() => setShowAddExpense(true)}>
          <Icons.Plus /> Add Expense
        </button>
      </div>
    </div>
  );
}
