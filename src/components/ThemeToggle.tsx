import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Monitor, Check } from 'lucide-react';
import { useTheme, ThemePreference } from '../context/ThemeContext';
import { cn } from '../lib/utils';

interface ThemeToggleProps {
  variant?: 'icon' | 'pill' | 'sidebar';
  className?: string;
}

const OPTIONS: Array<{ value: ThemePreference; label: string; icon: React.ReactNode }> = [
  { value: 'light', label: 'Light', icon: <Sun size={14} className="text-amber-500" /> },
  { value: 'dark', label: 'Dark', icon: <Moon size={14} className="text-sky-400" /> },
  { value: 'system', label: 'System', icon: <Monitor size={14} className="text-slate-400" /> },
];

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ variant = 'icon', className }) => {
  const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (variant === 'sidebar') {
    return (
      <div className={cn('grid grid-cols-3 gap-1 p-1 rounded-xl bg-white/[0.05] border border-white/10', className)} role="radiogroup" aria-label="Color theme">
        {OPTIONS.map((opt) => {
          const active = theme === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setTheme(opt.value)}
              className={cn(
                'flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-[11px] font-semibold transition-all duration-200 cursor-pointer border-0',
                active
                  ? 'bg-orange-500 text-white shadow-xs'
                  : 'bg-transparent text-slate-300 hover:bg-orange-500/20 hover:text-orange-300'
              )}
            >
              {opt.value === 'light' ? <Sun size={12} /> : opt.value === 'dark' ? <Moon size={12} /> : <Monitor size={12} />}
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  if (variant === 'pill') {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} theme`}
        title={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
        className={cn(
          'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-150 cursor-pointer',
          'bg-white/90 hover:bg-slate-100 text-slate-700 border-slate-200/90 shadow-xs',
          'dark:bg-slate-900/80 dark:hover:bg-slate-800 dark:text-slate-200 dark:border-slate-700',
          className
        )}
      >
        {resolvedTheme === 'dark' ? (
          <>
            <Sun size={14} className="text-amber-400" />
            <span>Light</span>
          </>
        ) : (
          <>
            <Moon size={14} className="text-blue-700" />
            <span>Dark</span>
          </>
        )}
      </button>
    );
  }

  return (
    <div ref={menuRef} className={cn('relative', className)}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Theme selector. Current theme: ${theme} (${resolvedTheme})`}
        title="Change theme"
        className={cn(
          'inline-flex items-center justify-center w-9 h-9 rounded-xl border transition-all duration-200 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-orange-500/50',
          'bg-white hover:bg-orange-50 text-slate-700 hover:text-orange-600 border-slate-200/90 hover:border-orange-400/70 shadow-xs',
          'dark:bg-slate-800/90 dark:hover:bg-orange-500/15 dark:text-slate-200 dark:hover:text-orange-400 dark:border-slate-700 dark:hover:border-orange-400/60'
        )}
      >
        {resolvedTheme === 'dark' ? (
          <Moon size={16} className="text-sky-300" />
        ) : (
          <Sun size={16} className="text-amber-500" />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label="Theme options"
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.96 }}
            transition={{ duration: 0.14 }}
            className="absolute right-0 mt-2 w-36 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl p-1 z-[200]"
          >
            {OPTIONS.map((opt) => {
              const active = theme === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => {
                    setTheme(opt.value);
                    setOpen(false);
                  }}
                  className={cn(
                    'w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors duration-200 cursor-pointer border-0',
                    active
                      ? 'bg-orange-50 text-orange-600 dark:bg-orange-500/20 dark:text-orange-300'
                      : 'bg-transparent text-slate-700 hover:bg-orange-50/80 hover:text-orange-600 dark:text-slate-200 dark:hover:bg-orange-500/15 dark:hover:text-orange-400'
                  )}
                >
                  <span className="inline-flex items-center gap-2">
                    {opt.icon}
                    <span>{opt.label}</span>
                  </span>
                  {active && <Check size={13} />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
