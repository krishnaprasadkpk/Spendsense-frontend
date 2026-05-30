import type { Transaction, Category, WeeklyData, Insight } from '@/types';

export const TXS: Transaction[] = [
  { id: 1,  merchant: 'Swiggy',           category: 'Food',          amount: -320,   date: 'Today, 1:14 PM',     bg: 'var(--orange-s)', emoji: '🍜', src: 'Gmail'  },
  { id: 2,  merchant: 'PhonePe Transfer', category: 'Others',        amount: -500,   date: 'Today, 11:02 AM',    bg: 'var(--s3)',       emoji: '📤', src: 'Gmail'  },
  { id: 3,  merchant: 'Amazon',           category: 'Shopping',      amount: -1499,  date: 'Yesterday, 7:45 PM', bg: 'var(--purple-s)', emoji: '📦', src: 'Gmail'  },
  { id: 4,  merchant: 'Salary — Terawe', category: 'Income',        amount: 48000,  date: 'Mar 25',             bg: 'var(--green-s)',  emoji: '💼', src: 'Manual' },
  { id: 5,  merchant: 'Zomato',           category: 'Food',          amount: -210,   date: 'Mar 24',             bg: 'var(--orange-s)', emoji: '🍜', src: 'Gmail'  },
  { id: 6,  merchant: 'Ola',              category: 'Travel',        amount: -180,   date: 'Mar 23',             bg: 'var(--blue-s)',   emoji: '🚌', src: 'Gmail'  },
  { id: 7,  merchant: 'Airtel',           category: 'Bills',         amount: -399,   date: 'Mar 22',             bg: 'var(--red-s)',    emoji: '⚡', src: 'Gmail'  },
  { id: 8,  merchant: 'Blinkit',          category: 'Food',          amount: -640,   date: 'Mar 21',             bg: 'var(--orange-s)', emoji: '🛒', src: 'Gmail'  },
  { id: 9,  merchant: 'BookMyShow',       category: 'Entertainment', amount: -600,   date: 'Mar 20',             bg: 'var(--amber-s)',  emoji: '🎬', src: 'Gmail'  },
  { id: 10, merchant: 'BESCOM Bill',      category: 'Bills',         amount: -820,   date: 'Mar 19',             bg: 'var(--red-s)',    emoji: '⚡', src: 'Gmail'  },
];

export const CATS: Category[] = [
  { name: 'Food',     pct: 34, amt: 4820, color: '#f97316' },
  { name: 'Shopping', pct: 22, amt: 3100, color: '#a855f7' },
  { name: 'Bills',    pct: 18, amt: 2540, color: '#ef4444' },
  { name: 'Travel',   pct: 14, amt: 1980, color: '#3b82f6' },
  { name: 'Others',   pct: 12, amt: 1700, color: '#52525b' },
];

export const WEEKLY: WeeklyData[] = [
  { d: 'M', v: 620  },
  { d: 'T', v: 280  },
  { d: 'W', v: 940  },
  { d: 'T', v: 450  },
  { d: 'F', v: 1200 },
  { d: 'S', v: 380  },
  { d: 'S', v: 260  },
];

export const INSIGHTS: Insight[] = [
  { tag: 'Spending Pattern', tc: '#f97316', title: 'Food orders spike on Fridays',       body: 'You spend 3× more on food deliveries on Fridays. A ₹300 cap on Friday evenings could save ~₹800/month.' },
  { tag: 'Opportunity',      tc: '#22c55e', title: 'Streaming subscriptions overlap',    body: '3 active OTT subscriptions detected. Based on transaction patterns, dropping one could free up ₹499/month.' },
  { tag: 'Savings',          tc: '#3b82f6', title: 'Income-to-expense ratio is healthy', body: 'At 68% spend ratio, moving 15% to a liquid fund could generate ~₹720/month in passive returns.' },
  { tag: 'Anomaly',          tc: '#ef4444', title: 'Unusual transaction on Mar 18',      body: 'An Amazon charge of ₹4,999 is 4× above your typical shopping size. Worth verifying.' },
  { tag: 'Goal',             tc: '#a855f7', title: 'Emergency fund on track',            body: "At current savings rate you'll reach ₹50,000 goal in approximately 6 weeks." },
  { tag: 'Reminder',         tc: '#f59e0b', title: 'Two bills due this week',            body: 'Airtel (₹399) and estimated credit card payment (~₹4,200) are both due in the next 5 days.' },
];
