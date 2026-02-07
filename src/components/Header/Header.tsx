import { useState, useEffect, useRef } from 'react';
import { formatCurrency } from '../../utils';
import styles from './Header.module.css';

interface HeaderProps {
  currentBalance: number;
  tightThreshold: number;
  onBalanceChange: (balance: number) => void;
  onThresholdChange: (threshold: number) => void;
}

export function Header({
  currentBalance,
  tightThreshold,
  onBalanceChange,
  onThresholdChange,
}: HeaderProps) {
  const [isEditingBalance, setIsEditingBalance] = useState(false);
  const [isEditingThreshold, setIsEditingThreshold] = useState(false);
  const [balanceInput, setBalanceInput] = useState(currentBalance.toString());
  const [thresholdInput, setThresholdInput] = useState(tightThreshold.toString());
  const balanceInputRef = useRef<HTMLInputElement>(null);
  const thresholdInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditingBalance && balanceInputRef.current) {
      balanceInputRef.current.focus();
      balanceInputRef.current.select();
    }
  }, [isEditingBalance]);

  useEffect(() => {
    if (isEditingThreshold && thresholdInputRef.current) {
      thresholdInputRef.current.focus();
      thresholdInputRef.current.select();
    }
  }, [isEditingThreshold]);

  const handleBalanceSave = () => {
    const value = parseFloat(balanceInput.replace(/[^0-9.-]/g, ''));
    if (!isNaN(value)) {
      onBalanceChange(value);
    }
    setIsEditingBalance(false);
  };

  const handleThresholdSave = () => {
    const value = parseFloat(thresholdInput.replace(/[^0-9.-]/g, ''));
    if (!isNaN(value) && value >= 0) {
      onThresholdChange(value);
    }
    setIsEditingThreshold(false);
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="3" y="6" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="2"/>
              <path d="M3 10h18" stroke="currentColor" strokeWidth="2"/>
              <circle cx="17" cy="14" r="1.5" fill="currentColor"/>
            </svg>
          </div>
          <div className={styles.brandText}>
            <h1 className={styles.title}>Cashflow 13</h1>
            <span className={styles.subtitle}>13-week forecast</span>
          </div>
        </div>

        <div className={styles.controls}>
          <div className={styles.balanceGroup}>
            <label className={styles.label}>Current Balance</label>
            {isEditingBalance ? (
              <input
                ref={balanceInputRef}
                type="text"
                className={styles.balanceInput}
                value={balanceInput}
                onChange={(e) => setBalanceInput(e.target.value)}
                onBlur={handleBalanceSave}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleBalanceSave();
                  if (e.key === 'Escape') setIsEditingBalance(false);
                }}
              />
            ) : (
              <button
                className={styles.balanceDisplay}
                onClick={() => {
                  setBalanceInput(currentBalance.toString());
                  setIsEditingBalance(true);
                }}
              >
                {formatCurrency(currentBalance)}
              </button>
            )}
          </div>

          <div className={styles.thresholdGroup}>
            <label className={styles.label}>Warning Below</label>
            {isEditingThreshold ? (
              <input
                ref={thresholdInputRef}
                type="text"
                className={styles.thresholdInput}
                value={thresholdInput}
                onChange={(e) => setThresholdInput(e.target.value)}
                onBlur={handleThresholdSave}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleThresholdSave();
                  if (e.key === 'Escape') setIsEditingThreshold(false);
                }}
              />
            ) : (
              <button
                className={styles.thresholdDisplay}
                onClick={() => {
                  setThresholdInput(tightThreshold.toString());
                  setIsEditingThreshold(true);
                }}
              >
                {formatCurrency(tightThreshold)}
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
