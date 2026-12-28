import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../lib/utils';

export type RevealDirection = 'up' | 'left' | 'right' | 'none';

export interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: RevealDirection;
  distance?: number;
  yOffset?: number;
  duration?: number;
  scale?: number;
  /** Bidirectional by default (once=false) so elements re-animate when scrolling up or down. */
  once?: boolean;
}

const EASE_CALM = [0.22, 1, 0.36, 1] as const;

function getInitialOffset(direction: RevealDirection, distance: number, yOffset?: number) {
  switch (direction) {
    case 'left':
      return { x: -distance, y: 0 };
    case 'right':
      return { x: distance, y: 0 };
    case 'none':
      return { x: 0, y: 0 };
    case 'up':
    default:
      return { x: 0, y: yOffset ?? distance };
  }
}

/**
 * Calm, bidirectional viewport-triggered scroll reveal using Framer Motion.
 * Re-animates smoothly when scrolling both downward AND upward (`once: false` by default).
 * Safe for dynamically loaded content and respects prefers-reduced-motion.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className,
  delay = 0,
  direction = 'up',
  distance = 40,
  yOffset = 22,
  duration = 1.25,
  scale = 1,
  once = false,
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const offset = getInitialOffset(direction, distance, yOffset);

  return (
    <motion.div
      initial={{
        opacity: 0.01,
        x: offset.x,
        y: offset.y,
        scale: scale !== 1 ? scale : undefined,
      }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once, amount: 0.04 }}
      transition={{ duration, delay, ease: EASE_CALM }}
      className={cn('will-change-transform', className)}
    >
      {children}
    </motion.div>
  );
};

export interface TextRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
  className?: string;
  wordClassName?: string;
  highlightWords?: string[];
  highlightClassName?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  /** When true, animates immediately on mount (ideal for above-the-fold hero headings). */
  immediate?: boolean;
}

/**
 * Gradual, bidirectional fade + upward rise reveal for headings.
 * Keeps the heading text as one contiguous semantic DOM node for optimal
 * accessibility, text selection, SEO, and automated test queries.
 */
export const TextReveal: React.FC<TextRevealProps> = ({
  text,
  as: Tag = 'h2',
  className,
  delay = 0,
  duration = 1.3,
  immediate = false,
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  const MotionTag = motion[Tag] as React.ElementType;

  return (
    <MotionTag
      initial={{ opacity: 0.01, y: 24 }}
      animate={immediate ? { opacity: 1, y: 0 } : undefined}
      whileInView={immediate ? undefined : { opacity: 1, y: 0 }}
      viewport={immediate ? undefined : { once: false, amount: 0.05 }}
      transition={{
        duration,
        delay,
        ease: EASE_CALM,
      }}
      className={cn('will-change-transform', className)}
    >
      {text}
    </MotionTag>
  );
};

export interface FadeUpTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  immediate?: boolean;
}

/**
 * Progressive supporting copy reveal designed to follow headings smoothly (bidirectional).
 */
export const FadeUpText: React.FC<FadeUpTextProps> = ({
  children,
  className,
  delay = 0.25,
  duration = 1.25,
  immediate = false,
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.01, y: 18 }}
      animate={immediate ? { opacity: 1, y: 0 } : undefined}
      whileInView={immediate ? undefined : { opacity: 1, y: 0 }}
      viewport={immediate ? undefined : { once: false, amount: 0.05 }}
      transition={{ duration, delay, ease: EASE_CALM }}
      className={cn('will-change-transform', className)}
    >
      {children}
    </motion.div>
  );
};

export const StaggerRevealGroup: React.FC<{
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  once?: boolean;
}> = ({ children, className, staggerDelay = 0.16, once = false }) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.04 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: staggerDelay },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export interface StaggerRevealItemProps {
  children: React.ReactNode;
  className?: string;
  /** Direction the item slides in from when entering the viewport. */
  direction?: RevealDirection;
  /** Horizontal or vertical starting offset in px (30–50px recommended). */
  distance?: number;
  /** Animation duration in seconds (1.2–1.6s recommended). */
  duration?: number;
}

export const StaggerRevealItem: React.FC<StaggerRevealItemProps> = ({
  children,
  className,
  direction = 'up',
  distance = 40,
  duration = 1.35,
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const offset = getInitialOffset(direction, distance, 26);

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0.01, x: offset.x, y: offset.y },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          transition: { duration, ease: EASE_CALM },
        },
      }}
      className={cn('will-change-transform', className)}
    >
      {children}
    </motion.div>
  );
};

/** Helper to alternate card entrance direction smoothly across grids and rows. */
export function alternatingDirection(index: number): 'left' | 'right' {
  return index % 2 === 0 ? 'left' : 'right';
}

/** Staggered, non-synchronized floating CSS classes for subtle continuous card lift (6–9px, 4.8–6.4s). */
export function floatingClass(index: number): string {
  const variants = ['animate-float-a', 'animate-float-b', 'animate-float-c', 'animate-float-d'];
  return variants[index % variants.length];
}
