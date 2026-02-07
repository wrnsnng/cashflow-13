import { useState, useEffect, useCallback } from 'react';
import type { Transaction, AppState } from '../types';
import { generateId } from '../utils';

const STORAGE_KEY = 'cashflow-13-data';

const defaultState: AppState = {
  currentBalance: 10000,
  transactions: [],
  tightThreshold: 2000,
};

function loadState(): AppState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Failed to load state:', e);
  }
  return defaultState;
}

function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save state:', e);
  }
}

export function useStore() {
  const [state, setState] = useState<AppState>(loadState);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const setCurrentBalance = useCallback((balance: number) => {
    setState(prev => ({ ...prev, currentBalance: balance }));
  }, []);

  const setTightThreshold = useCallback((threshold: number) => {
    setState(prev => ({ ...prev, tightThreshold: threshold }));
  }, []);

  const addTransaction = useCallback((
    transaction: Omit<Transaction, 'id'>
  ) => {
    setState(prev => ({
      ...prev,
      transactions: [...prev.transactions, { ...transaction, id: generateId() }],
    }));
  }, []);

  const updateTransaction = useCallback((
    id: string,
    updates: Partial<Omit<Transaction, 'id'>>
  ) => {
    setState(prev => ({
      ...prev,
      transactions: prev.transactions.map(t =>
        t.id === id ? { ...t, ...updates } : t
      ),
    }));
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      transactions: prev.transactions.filter(t => t.id !== id),
    }));
  }, []);

  const resetData = useCallback(() => {
    setState(defaultState);
  }, []);

  return {
    ...state,
    setCurrentBalance,
    setTightThreshold,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    resetData,
  };
}
