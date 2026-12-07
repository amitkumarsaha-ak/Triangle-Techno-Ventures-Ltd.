"use client";

import React from "react";
import { motion, MotionConfig, type Variants } from "framer-motion";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";

const EASE_CORPORATE = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.1,
} as const;

/**
 * Respects user OS reduced-motion preferences globally.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Smooth page-to-page and language-switch (EN | বাংলা) transition wrapper.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { locale } = useApp();

  return (
    <motion.div
      key={`${pathname}-${locale}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: EASE_CORPORATE }}
      className="flex-1 flex flex-col"
    >
      {children}
    </motion.div>
  );
}

interface FadeUpProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
}

/**
 * Scroll-reveal fade-in + slide-up block for sections and headings.
 */
export function FadeUp({
  children,
  className = "",
  delay = 0,
  duration = 0.45,
  yOffset = 20,
}: FadeUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration, delay, ease: EASE_CORPORATE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.04,
    },
  },
};

const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: EASE_CORPORATE,
    },
  },
};

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  /**
   * When true, animates immediately on mount instead of waiting for scroll.
   * Useful for dynamically filtered grids (e.g., Products / Projects filters).
   */
  immediate?: boolean;
}

/**
 * Staggered grid/list container (0.1s delay between child items).
 */
export function StaggerGrid({
  children,
  className = "",
  immediate = false,
}: StaggerGridProps) {
  if (immediate) {
    return (
      <motion.div
        variants={staggerContainerVariants}
        initial="hidden"
        animate="visible"
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Child item inside a StaggerGrid.
 */
export function StaggerItem({ children, className = "" }: StaggerItemProps) {
  return (
    <motion.div variants={staggerItemVariants} className={className}>
      {children}
    </motion.div>
  );
}

interface InteractiveCardProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

/**
 * Corporate card with scroll-stagger support and hover lift/scale + soft red shadow.
 */
export function InteractiveCard({
  children,
  className = "",
  id,
}: InteractiveCardProps) {
  return (
    <motion.div
      id={id}
      variants={staggerItemVariants}
      whileHover={{
        scale: 1.03,
        y: -4,
        transition: { duration: 0.22, ease: EASE_CORPORATE },
      }}
      className={`transition-[border-color,box-shadow] duration-200 hover:border-brand-red/60 hover:shadow-[0_14px_30px_-10px_rgba(217,4,41,0.22)] ${className}`}
    >
      {children}
    </motion.div>
  );
}
