import { animate, useMotionValue, useTransform } from "framer-motion";
import { motion } from "framer-motion";
import { useEffect } from "react";
import { useReducedMotion } from "@/lib/motion";

export function CountUp({
  to,
  duration = 1.2,
  format = (v: number) => Math.round(v).toString(),
  className,
}: {
  to: number;
  duration?: number;
  format?: (v: number) => string;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const mv = useMotionValue(reduced ? to : 0);
  const text = useTransform(mv, (v) => format(v));

  useEffect(() => {
    if (reduced) {
      mv.set(to);
      return;
    }
    const controls = animate(mv, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
    });
    return () => controls.stop();
  }, [to, duration, reduced, mv]);

  return <motion.span className={className}>{text}</motion.span>;
}
