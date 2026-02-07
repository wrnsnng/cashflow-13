import type { WeekData } from '../../types';
import { formatDate, formatCurrency } from '../../utils';
import styles from './WeekCard.module.css';

interface WeekCardProps {
  week: WeekData;
  isCurrentWeek: boolean;
}

export function WeekCard({ week, isCurrentWeek }: WeekCardProps) {
  const statusClass = styles[week.status];
  
  return (
    <div className={`${styles.card} ${statusClass} ${isCurrentWeek ? styles.current : ''}`}>
      <div className={styles.header}>
        <span className={styles.weekLabel}>Week {week.weekNumber}</span>
        {isCurrentWeek && <span className={styles.currentBadge}>Now</span>}
      </div>
      
      <div className={styles.dateRange}>
        {formatDate(week.weekStart)} – {formatDate(week.weekEnd)}
      </div>
      
      <div className={styles.balance}>
        {formatCurrency(week.endingBalance)}
      </div>
      
      <div className={styles.changes}>
        {week.income > 0 && (
          <div className={styles.income}>
            +{formatCurrency(week.income)}
          </div>
        )}
        {week.expenses > 0 && (
          <div className={styles.expense}>
            −{formatCurrency(week.expenses)}
          </div>
        )}
        {week.income === 0 && week.expenses === 0 && (
          <div className={styles.noChanges}>No changes</div>
        )}
      </div>
      
      {week.transactions.length > 0 && (
        <div className={styles.transactionCount}>
          {week.transactions.length} item{week.transactions.length !== 1 ? 's' : ''}
        </div>
      )}
    </div>
  );
}
