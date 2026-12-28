import React from 'react';
import { cn } from '../../lib/utils';

export interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showPercentage?: boolean;
  tone?: 'primary' | 'success' | 'warning' | 'danger' | 'cyan';
  size?: 'xs' | 'sm' | 'md';
  className?: string;
}

const TONE_MAP = {
  primary: 'from-blue-600 to-indigo-500',
  success: 'from-emerald-500 to-teal-500',
  warning: 'from-amber-500 to-orange-500',
  danger: 'from-red-500 to-rose-500',
  cyan: 'from-[#174A75] to-[#167D9A]',
};

const SIZE_MAP = {
  xs: 'h-1.5',
  sm: 'h-2',
  md: 'h-2.5',
};

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  label,
  showPercentage = false,
  tone = 'primary',
  size = 'sm',
  className,
}) => {
  const safeMax = max <= 0 ? 100 : max;
  const pct = Math.min(100, Math.max(0, Math.round((value / safeMax) * 100)));

  return (
    <div className={cn('w-full', className)}>
      {(label || showPercentage) && (
        <div className="flex items-center justify-between text-xs mb-1.5">
          {label && <span className="font-semibold text-slate-600 dark:text-slate-300">{label}</span>}
          {showPercentage && (
            <span className="font-bold text-slate-800 dark:text-slate-100 tabular-nums">{pct}%</span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || 'Progress'}
        className={cn(
          'w-full rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden',
          SIZE_MAP[size]
        )}
      >
        <div
          style={{ width: `${pct}%` }}
          className={cn(
            'h-full rounded-full bg-gradient-to-r transition-all duration-500 ease-smooth',
            TONE_MAP[tone]
          )}
        />
      </div>
    </div>
  );
};
