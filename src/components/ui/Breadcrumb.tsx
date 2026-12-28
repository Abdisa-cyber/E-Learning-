import React from 'react';
import { ChevronRight } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
  icon?: React.ReactNode;
}

export const Breadcrumb: React.FC<{
  items: BreadcrumbItem[];
  className?: string;
}> = ({ items, className }) => {
  if (!items.length) return null;

  return (
    <nav aria-label="Breadcrumb" className={cn('flex items-center flex-wrap gap-1.5 text-xs', className)}>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            {idx > 0 && (
              <ChevronRight size={13} className="text-slate-400 dark:text-slate-500 shrink-0 rtl:rotate-180" aria-hidden="true" />
            )}
            {item.onClick && !isLast ? (
              <button
                type="button"
                onClick={item.onClick}
                className="inline-flex items-center gap-1.5 font-medium text-slate-500 hover:text-blue-700 dark:text-slate-400 dark:hover:text-sky-300 transition-colors bg-transparent border-0 p-0 cursor-pointer"
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ) : (
              <span
                aria-current={isLast ? 'page' : undefined}
                className={cn(
                  'inline-flex items-center gap-1.5',
                  isLast
                    ? 'font-semibold text-slate-900 dark:text-slate-100'
                    : 'font-medium text-slate-500 dark:text-slate-400'
                )}
              >
                {item.icon}
                <span>{item.label}</span>
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
