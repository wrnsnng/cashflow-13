import type { Transaction, WeekData, RecurrenceType } from './types';

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}

export function getWeekStart(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Monday start
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function getWeekEnd(weekStart: Date): Date {
  const d = new Date(weekStart);
  d.setDate(d.getDate() + 6);
  d.setHours(23, 59, 59, 999);
  return d;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getRecurrenceLabel(recurrence: RecurrenceType): string {
  switch (recurrence) {
    case 'once': return 'One-time';
    case 'weekly': return 'Weekly';
    case 'biweekly': return 'Bi-weekly';
    case 'monthly': return 'Monthly';
  }
}

function getRecurringDatesInRange(
  startDate: Date,
  recurrence: RecurrenceType,
  rangeStart: Date,
  rangeEnd: Date
): Date[] {
  const dates: Date[] = [];
  const current = new Date(startDate);
  
  // If one-time, just check if it's in range
  if (recurrence === 'once') {
    if (current >= rangeStart && current <= rangeEnd) {
      dates.push(new Date(current));
    }
    return dates;
  }
  
  // Move to first occurrence in or after range start
  while (current < rangeStart) {
    switch (recurrence) {
      case 'weekly':
        current.setDate(current.getDate() + 7);
        break;
      case 'biweekly':
        current.setDate(current.getDate() + 14);
        break;
      case 'monthly':
        current.setMonth(current.getMonth() + 1);
        break;
    }
  }
  
  // Collect all occurrences in range
  while (current <= rangeEnd) {
    dates.push(new Date(current));
    switch (recurrence) {
      case 'weekly':
        current.setDate(current.getDate() + 7);
        break;
      case 'biweekly':
        current.setDate(current.getDate() + 14);
        break;
      case 'monthly':
        current.setMonth(current.getMonth() + 1);
        break;
    }
  }
  
  return dates;
}

export function calculate13Weeks(
  currentBalance: number,
  transactions: Transaction[],
  tightThreshold: number
): WeekData[] {
  const weeks: WeekData[] = [];
  const today = new Date();
  let runningBalance = currentBalance;
  
  // Generate 13 weeks starting from current week
  const firstWeekStart = getWeekStart(today);
  
  for (let i = 0; i < 13; i++) {
    const weekStart = new Date(firstWeekStart);
    weekStart.setDate(weekStart.getDate() + i * 7);
    const weekEnd = getWeekEnd(weekStart);
    
    // Find all transactions that occur this week
    const weekTransactions: Transaction[] = [];
    let income = 0;
    let expenses = 0;
    
    for (const transaction of transactions) {
      const transactionDate = new Date(transaction.date);
      const occurrences = getRecurringDatesInRange(
        transactionDate,
        transaction.recurrence,
        weekStart,
        weekEnd
      );
      
      for (const _occurrence of occurrences) {
        weekTransactions.push(transaction);
        if (transaction.amount > 0) {
          income += transaction.amount;
        } else {
          expenses += Math.abs(transaction.amount);
        }
      }
    }
    
    const netChange = income - expenses;
    runningBalance += netChange;
    
    let status: 'healthy' | 'tight' | 'danger';
    if (runningBalance < 0) {
      status = 'danger';
    } else if (runningBalance < tightThreshold) {
      status = 'tight';
    } else {
      status = 'healthy';
    }
    
    weeks.push({
      weekStart,
      weekEnd,
      weekNumber: i + 1,
      transactions: weekTransactions,
      income,
      expenses,
      netChange,
      endingBalance: runningBalance,
      status,
    });
  }
  
  return weeks;
}
