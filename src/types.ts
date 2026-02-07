export type RecurrenceType = 'once' | 'weekly' | 'biweekly' | 'monthly';

export interface Transaction {
  id: string;
  name: string;
  amount: number; // positive = income, negative = expense
  date: string; // ISO date string
  recurrence: RecurrenceType;
  category?: string;
}

export interface WeekData {
  weekStart: Date;
  weekEnd: Date;
  weekNumber: number;
  transactions: Transaction[];
  income: number;
  expenses: number;
  netChange: number;
  endingBalance: number;
  status: 'healthy' | 'tight' | 'danger';
}

export interface AppState {
  currentBalance: number;
  transactions: Transaction[];
  tightThreshold: number; // Below this = yellow
}
