import type { Transaction } from '../../types';
import { formatCurrency, getRecurrenceLabel } from '../../utils';
import styles from './TransactionList.module.css';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

export function TransactionList({ transactions, onDelete }: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <rect x="8" y="12" width="32" height="24" rx="4" stroke="currentColor" strokeWidth="2"/>
            <path d="M8 20h32" stroke="currentColor" strokeWidth="2"/>
            <circle cx="36" cy="28" r="2" fill="currentColor"/>
          </svg>
        </div>
        <p className={styles.emptyText}>No transactions yet</p>
        <p className={styles.emptySubtext}>Add income and expenses to see your forecast</p>
      </div>
    );
  }

  // Sort: recurring first, then by date
  const sortedTransactions = [...transactions].sort((a, b) => {
    if (a.recurrence !== 'once' && b.recurrence === 'once') return -1;
    if (a.recurrence === 'once' && b.recurrence !== 'once') return 1;
    return new Date(a.date).getTime() - new Date(b.date).getTime();
  });

  const recurring = sortedTransactions.filter(t => t.recurrence !== 'once');
  const oneTime = sortedTransactions.filter(t => t.recurrence === 'once');

  return (
    <div className={styles.container}>
      {recurring.length > 0 && (
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Recurring</h3>
          <div className={styles.list}>
            {recurring.map(t => (
              <TransactionItem key={t.id} transaction={t} onDelete={onDelete} />
            ))}
          </div>
        </div>
      )}
      
      {oneTime.length > 0 && (
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>One-time</h3>
          <div className={styles.list}>
            {oneTime.map(t => (
              <TransactionItem key={t.id} transaction={t} onDelete={onDelete} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function TransactionItem({ 
  transaction, 
  onDelete 
}: { 
  transaction: Transaction; 
  onDelete: (id: string) => void;
}) {
  const isIncome = transaction.amount > 0;
  const date = new Date(transaction.date);
  
  return (
    <div className={styles.item}>
      <div className={styles.itemInfo}>
        <span className={styles.itemName}>{transaction.name}</span>
        <span className={styles.itemMeta}>
          {transaction.recurrence !== 'once' && (
            <span className={styles.recurrence}>
              {getRecurrenceLabel(transaction.recurrence)}
            </span>
          )}
          <span className={styles.date}>
            {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
        </span>
      </div>
      
      <div className={styles.itemActions}>
        <span className={`${styles.amount} ${isIncome ? styles.income : styles.expense}`}>
          {isIncome ? '+' : '−'}{formatCurrency(Math.abs(transaction.amount))}
        </span>
        <button
          className={styles.deleteButton}
          onClick={() => onDelete(transaction.id)}
          title="Delete transaction"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
