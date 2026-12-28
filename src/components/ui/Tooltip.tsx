import React from 'react';
import { cn } from '../../lib/utils';

export interface TooltipProps {
  content: string;
  children: React.ReactNode;
  position?: 'top' | 'bottom';
  className?: string;
}

export const Tooltip: React.FC<TooltipProps> = ({
  content,
  children,
  position = 'top',
  className,
}) => (
  <span className={cn('relative inline-flex group/tooltip', className)}>
    {children}
    <span
      role="tooltip"
      className={cn(
        'pointer-events-none absolute left-1/2 -translate-x-1/2 z-[150] whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-semibold shadow-lg transition-all duration-150 opacity-0 scale-95 group-hover/tooltip:opacity-100 group-hover/tooltip:scale-100 group-focus-within/tooltip:opacity-100 group-focus-within/tooltip:scale-100',
        'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900',
        position === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'
      )}
    >
      {content}
    </span>
  </span>
);
