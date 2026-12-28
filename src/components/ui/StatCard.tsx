import React from 'react';
import { cn } from '../../lib/utils';

export interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  color?: 'primary' | 'teal' | 'indigo' | 'warning' | 'purple';
  iconBgColor?: string;
  iconColor?: string;
  subtext?: string;
  trendText?: string;
  trendType?: 'positive' | 'warning' | 'neutral';
  borderAccentColor?: string;
  className?: string;
}

const colorPresetMap: Record<
  NonNullable<StatCardProps['color']>,
  { iconBox: string; accentBorder: string }
> = {
  primary: {
    iconBox: 'bg-blue-50/90 text-blue-700 border border-blue-200/70 dark:bg-blue-500/15 dark:text-sky-300 dark:border-blue-400/30',
    accentBorder: 'bg-gradient-to-r from-blue-600 to-cyan-500',
  },
  teal: {
    iconBox: 'bg-teal-50/90 text-teal-700 border border-teal-200/70 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-400/30',
    accentBorder: 'bg-gradient-to-r from-teal-600 to-emerald-500',
  },
  indigo: {
    iconBox: 'bg-indigo-50/90 text-indigo-700 border border-indigo-200/70 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-400/30',
    accentBorder: 'bg-gradient-to-r from-indigo-600 to-blue-500',
  },
  warning: {
    iconBox: 'bg-amber-50/90 text-amber-700 border border-amber-200/70 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/30',
    accentBorder: 'bg-gradient-to-r from-amber-500 to-orange-500',
  },
  purple: {
    iconBox: 'bg-violet-50/90 text-violet-700 border border-violet-200/70 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-400/30',
    accentBorder: 'bg-gradient-to-r from-violet-600 to-indigo-500',
  },
};

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  icon,
  color = 'primary',
  iconBgColor,
  iconColor,
  subtext,
  trendText,
  trendType = 'positive',
  borderAccentColor,
  className,
}) => {
  const preset = colorPresetMap[color];
  const trendClass =
    trendType === 'warning'
      ? 'bg-amber-50 text-amber-700 border-amber-200/70 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/30'
      : trendType === 'neutral'
        ? 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
        : 'bg-emerald-50 text-emerald-700 border-emerald-200/70 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/30';

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 ring-1 ring-slate-900/[0.03] dark:ring-white/[0.04] rounded-2xl p-5 shadow-xs card-hover-lift flex items-center gap-4 group',
        className
      )}
      style={borderAccentColor ? { borderTopWidth: 3, borderTopColor: borderAccentColor } : undefined}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 w-24 h-24 rounded-full bg-gradient-to-br from-blue-100/70 dark:from-sky-500/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />
      {!borderAccentColor && (
        <div className={cn('absolute top-0 inset-x-0 h-[2.5px] opacity-85', preset.accentBorder)} />
      )}

      <div
        className={cn(
          'w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105',
          !iconBgColor && !iconColor && preset.iconBox
        )}
        style={{
          ...(iconBgColor ? { backgroundColor: iconBgColor } : {}),
          ...(iconColor ? { color: iconColor } : {}),
        }}
      >
        {icon}
      </div>

      <div className="flex-1 min-w-0">
        <div className="text-[11px] font-bold uppercase tracking-[0.07em] text-slate-500 dark:text-slate-400">
          {label}
        </div>
        <div className="text-2xl sm:text-[1.65rem] font-extrabold text-slate-950 dark:text-white leading-tight mt-0.5 tracking-tight tabular-nums">
          {value}
        </div>
        {(subtext || trendText) && (
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 flex items-center gap-1.5 flex-wrap">
            {trendText && (
              <span className={cn('inline-flex items-center px-1.5 py-0.5 rounded-md border text-[10px] font-bold', trendClass)}>
                {trendText}
              </span>
            )}
            {subtext && <span className="truncate">{subtext}</span>}
          </div>
        )}
      </div>
    </div>
  );
};
