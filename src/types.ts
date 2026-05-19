export type TransactionType = 'INCOME' | 'EXPENSE';

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  categoryId: string;
  note: string;
  date: string;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  icon: string;
}

export type Page = 'SPLASH' | 'AUTH' | 'DASHBOARD' | 'TRANSACTION' | 'STATS' | 'GOALS' | 'CALENDAR' | 'PROFILE';
