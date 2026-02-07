import type { WeekData } from '../../types';
import { WeekCard } from '../WeekCard/WeekCard';
import styles from './WeekGrid.module.css';

interface WeekGridProps {
  weeks: WeekData[];
}

export function WeekGrid({ weeks }: WeekGridProps) {
  return (
    <div className={styles.grid}>
      {weeks.map((week, index) => (
        <WeekCard
          key={week.weekStart.toISOString()}
          week={week}
          isCurrentWeek={index === 0}
        />
      ))}
    </div>
  );
}
