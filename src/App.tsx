import { useMemo } from 'react';
import { Header } from './components/Header/Header';
import { WeekGrid } from './components/WeekGrid/WeekGrid';
import { TransactionForm } from './components/TransactionForm/TransactionForm';
import { TransactionList } from './components/TransactionList/TransactionList';
import { useStore } from './hooks/useStore';
import { calculate13Weeks, formatCurrency } from './utils';
import styles from './App.module.css';

function App() {
  const {
    currentBalance,
    transactions,
    tightThreshold,
    setCurrentBalance,
    setTightThreshold,
    addTransaction,
    deleteTransaction,
  } = useStore();

  const weeks = useMemo(
    () => calculate13Weeks(currentBalance, transactions, tightThreshold),
    [currentBalance, transactions, tightThreshold]
  );

  // Calculate summary stats
  const totalIncome = weeks.reduce((sum, w) => sum + w.income, 0);
  const totalExpenses = weeks.reduce((sum, w) => sum + w.expenses, 0);
  const endingBalance = weeks[weeks.length - 1]?.endingBalance ?? currentBalance;
  const lowestBalance = Math.min(...weeks.map(w => w.endingBalance));
  const dangerWeeks = weeks.filter(w => w.status === 'danger').length;

  return (
    <div className={styles.app}>
      <Header
        currentBalance={currentBalance}
        tightThreshold={tightThreshold}
        onBalanceChange={setCurrentBalance}
        onThresholdChange={setTightThreshold}
      />
      
      <main className={styles.main}>
        <div className={styles.content}>
          {/* Summary Stats */}
          <div className={styles.summary}>
            <div className={styles.statCard}>
              <span className={styles.statLabel}>13-Week Outlook</span>
              <span className={`${styles.statValue} ${endingBalance < 0 ? styles.danger : styles.healthy}`}>
                {formatCurrency(endingBalance)}
              </span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statLabel}>Lowest Point</span>
              <span className={`${styles.statValue} ${lowestBalance < 0 ? styles.danger : lowestBalance < tightThreshold ? styles.tight : styles.healthy}`}>
                {formatCurrency(lowestBalance)}
              </span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statLabel}>Total Income</span>
              <span className={`${styles.statValue} ${styles.income}`}>
                +{formatCurrency(totalIncome)}
              </span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statLabel}>Total Expenses</span>
              <span className={`${styles.statValue} ${styles.expense}`}>
                −{formatCurrency(totalExpenses)}
              </span>
            </div>
            {dangerWeeks > 0 && (
              <div className={`${styles.statCard} ${styles.alertCard}`}>
                <span className={styles.statLabel}>⚠️ Alert</span>
                <span className={`${styles.statValue} ${styles.danger}`}>
                  {dangerWeeks} week{dangerWeeks !== 1 ? 's' : ''} in red
                </span>
              </div>
            )}
          </div>

          {/* Week Grid */}
          <section className={styles.gridSection}>
            <h2 className={styles.sectionTitle}>13-Week Forecast</h2>
            <WeekGrid weeks={weeks} />
          </section>
        </div>

        {/* Sidebar */}
        <aside className={styles.sidebar}>
          <div className={styles.sidebarSection}>
            <TransactionForm onAdd={addTransaction} />
          </div>
          <div className={styles.sidebarSection}>
            <h2 className={styles.sidebarTitle}>Transactions</h2>
            <TransactionList
              transactions={transactions}
              onDelete={deleteTransaction}
            />
          </div>
        </aside>
      </main>
    </div>
  );
}

export default App;
