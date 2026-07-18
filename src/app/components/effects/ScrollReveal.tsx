import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion as useFramerReducedMotion } from "motion/react";
import { useReducedMotion } from "./useReducedMotion";

export type ScrollRevealProps = {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  /** Stagger delay (ms) for groups */
  delayMs?: number;
  /** Animation duration (ms) */
  durationMs?: number;
  /** If true, always show children (no reveal) */
  disable?: boolean;
};

export function ScrollReveal({
  children,
  className,
  style,
  delayMs = 0,
  durationMs = 600,
  disable = false,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  const reducedMotion = useReducedMotion();
  const framerReduced = useFramerReducedMotion();
  const shouldDisable = disable || reducedMotion || framerReduced;

  const transition = useMemo(
    () => ({
      duration: durationMs / 1000,
      ease: [0.22, 1, 0.36, 1],
      delay: delayMs / 1000,
    }),
    [durationMs, delayMs]
  );

  useEffect(() => {
    if (shouldDisable) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [shouldDisable]);

  return (
    <div ref={ref} className={className} style={style}>
      <motion.div
        initial={shouldDisable ? false : { opacity: 0, y: 14, scale: 0.98 }}
        animate={visible || shouldDisable ? { opacity: 1, y: 0, scale: 1 } : undefined}
        transition={transition}
        style={{ willChange: "transform, opacity" }}
      >
        {children}
      </motion.div>
    </div>
  );
}

