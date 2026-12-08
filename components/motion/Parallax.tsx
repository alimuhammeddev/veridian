"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * Translates its child vertically as the wrapper scrolls through the viewport.
 * The child should be oversized (e.g. inset -10% top/bottom) so no edges show.
 */
export function Parallax({
  children,
  className,
  strength = 12,
}: {
  children: React.ReactNode;
  className?: string;
  /** Percentage of travel across the full scroll range */
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);

  return (
    <div
      ref={ref}
      className={`overflow-hidden ${className?.includes("absolute") ? "" : "relative"} ${className ?? ""}`}
    >
      <motion.div className="absolute inset-x-0 inset-y-[-15%]" style={reduce ? undefined : { y }}>
        {children}
      </motion.div>
    </div>
  );
}
