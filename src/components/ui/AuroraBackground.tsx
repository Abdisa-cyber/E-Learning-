import React from 'react';
import { cn } from '../../lib/utils';

export interface AuroraBackgroundProps {
  variant?: 'hero' | 'dark' | 'light' | 'subtle';
  className?: string;
  children?: React.ReactNode;
}

/**
 * Lightweight CSS-only animated mesh gradient with flowing blue, cyan, and subtle violet aurora orbs.
 * Zero JS animation loops; fully respects prefers-reduced-motion.
 */
export const AuroraBackground: React.FC<AuroraBackgroundProps> = ({
  variant = 'dark',
  className,
  children,
}) => {
  const isLight = variant === 'light' || variant === 'subtle';

  return (
    <div
      className={cn(
        'relative overflow-hidden',
        variant === 'hero' && 'bg-[#061529]',
        variant === 'dark' && 'bg-[#07152e]',
        variant === 'light' && 'bg-slate-50 dark:bg-[#07152e]',
        variant === 'subtle' && 'animated-gradient-subtle',
        className
      )}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Flowing Blue Orb */}
        <div
          className={cn(
            'absolute -top-[28%] -left-[12%] h-[65%] w-[55%] rounded-full blur-[88px] animate-aurora-1 motion-reduce:animate-none',
            isLight
              ? 'bg-blue-500/18 dark:bg-blue-500/28'
              : 'bg-[#1d4ed8]/38'
          )}
        />
        {/* Flowing Cyan Orb */}
        <div
          className={cn(
            'absolute -bottom-[24%] -right-[8%] h-[62%] w-[52%] rounded-full blur-[92px] animate-aurora-2 motion-reduce:animate-none',
            isLight
              ? 'bg-cyan-500/14 dark:bg-cyan-500/24'
              : 'bg-[#167d9a]/36'
          )}
        />
        {/* Subtle Violet Depth Orb */}
        <div
          className={cn(
            'absolute top-[18%] left-[38%] h-[48%] w-[40%] rounded-full blur-[96px] animate-aurora-3 motion-reduce:animate-none',
            isLight
              ? 'bg-indigo-500/12 dark:bg-violet-500/18'
              : 'bg-indigo-600/22'
          )}
        />
        {!isLight && (
          <div className="absolute inset-0 bg-grid-pattern-dark opacity-30" />
        )}
      </div>
      {children && <div className="relative z-10">{children}</div>}
    </div>
  );
};
