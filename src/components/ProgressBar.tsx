import { motion } from 'framer-motion';

interface ProgressBarProps {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, (current / total) * 100));

  return (
    <div style={{ width: '100%', marginBottom: 'var(--spacing-xl)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--spacing-xs)', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        <span>Progress</span>
        <span>{current} of {total}</span>
      </div>
      <div style={{ height: '8px', backgroundColor: 'var(--secondary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          style={{ height: '100%', backgroundColor: 'var(--primary)', borderRadius: 'var(--radius-full)' }}
        />
      </div>
    </div>
  );
}
