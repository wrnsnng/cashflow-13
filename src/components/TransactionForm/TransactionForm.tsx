import { useState } from 'react';
import type { RecurrenceType } from '../../types';
import styles from './TransactionForm.module.css';

interface TransactionFormProps {
  onAdd: (transaction: {
    name: string;
    amount: number;
    date: string;
    recurrence: RecurrenceType;
  }) => void;
}

export function TransactionForm({ onAdd }: TransactionFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [recurrence, setRecurrence] = useState<RecurrenceType>('once');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const numAmount = parseFloat(amount);
    if (!name.trim() || isNaN(numAmount) || numAmount <= 0) return;
    
    onAdd({
      name: name.trim(),
      amount: type === 'expense' ? -numAmount : numAmount,
      date,
      recurrence,
    });
    
    // Reset form
    setName('');
    setAmount('');
    setDate(new Date().toISOString().split('T')[0]);
    setRecurrence('once');
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <button className={styles.addButton} onClick={() => setIsOpen(true)}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        Add Transaction
      </button>
    );
  }

  return (
    <div className={styles.formContainer}>
      <div className={styles.formHeader}>
        <h3 className={styles.formTitle}>New Transaction</h3>
        <button className={styles.closeButton} onClick={() => setIsOpen(false)}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>
      
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.typeToggle}>
          <button
            type="button"
            className={`${styles.typeButton} ${type === 'expense' ? styles.activeExpense : ''}`}
            onClick={() => setType('expense')}
          >
            Expense
          </button>
          <button
            type="button"
            className={`${styles.typeButton} ${type === 'income' ? styles.activeIncome : ''}`}
            onClick={() => setType('income')}
          >
            Income
          </button>
        </div>
        
        <div className={styles.field}>
          <label htmlFor="name" className={styles.label}>Description</label>
          <input
            id="name"
            type="text"
            className={styles.input}
            placeholder="e.g., Rent, Salary, Utilities"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoFocus
          />
        </div>
        
        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="amount" className={styles.label}>Amount</label>
            <div className={styles.amountWrapper}>
              <span className={styles.currencySymbol}>$</span>
              <input
                id="amount"
                type="number"
                className={styles.amountInput}
                placeholder="0"
                min="0"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
          </div>
          
          <div className={styles.field}>
            <label htmlFor="date" className={styles.label}>Start Date</label>
            <input
              id="date"
              type="date"
              className={styles.input}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>
        
        <div className={styles.field}>
          <label htmlFor="recurrence" className={styles.label}>Recurrence</label>
          <select
            id="recurrence"
            className={styles.select}
            value={recurrence}
            onChange={(e) => setRecurrence(e.target.value as RecurrenceType)}
          >
            <option value="once">One-time</option>
            <option value="weekly">Weekly</option>
            <option value="biweekly">Bi-weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>
        
        <button type="submit" className={styles.submitButton}>
          Add {type === 'expense' ? 'Expense' : 'Income'}
        </button>
      </form>
    </div>
  );
}
