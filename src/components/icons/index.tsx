import {
  FiGrid,
  FiList,
  FiZap,
  FiFileText,
  FiArrowUp,
  FiPlus,
  FiRefreshCw,
  FiLock,
  FiCheck,
  FiX,
  FiChevronRight,
  FiTrendingUp,
  FiTrendingDown,
  FiLogOut,
} from 'react-icons/fi';

export const Icons = {
  Dashboard: FiGrid,
  Transactions: FiList,
  Insights: FiZap,
  Report: FiFileText,
  Upgrade: FiArrowUp,
  Plus: FiPlus,
  Refresh: FiRefreshCw,
  Lock: FiLock,
  Check: FiCheck,
  X: FiX,
  ChevRight: FiChevronRight,
  TrendUp: FiTrendingUp,
  TrendDown: FiTrendingDown,
  LogOut: FiLogOut,
  LogoMark: () => (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="7" stroke="#000" strokeWidth="1.4" />
      <path d="M8 4.5v1.3c1.2.2 2.1 1 2.1 2s-.9 1.8-2.1 2v1.7" stroke="#000" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M6 5.8c.3-.5 1-.8 1.6-.8" stroke="#000" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  ),
};
