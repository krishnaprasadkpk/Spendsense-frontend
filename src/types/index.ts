export interface Transaction {
  id: number;
  merchant: string;
  category: string;
  amount: number;
  date: string;
  bg: string;
  emoji: string;
  src: string;
}

export interface Category {
  name: string;
  pct: number;
  amt: number;
  color: string;
}

export interface WeeklyData {
  d: string;
  v: number;
}

export interface Insight {
  tag: string;
  tc: string;
  title: string;
  body: string;
}

export interface ScoreItem {
  n: string;
  v: number;
  c: string;
}
