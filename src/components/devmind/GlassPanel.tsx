import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, type ReactNode, type MouseEvent } from "react";
import { useReducedMotion } from "@/lib/motion";

type Props = {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
  soft?: boolean;
  as?: "div" | "section" | "article";
};

export function GlassPanel({
  children,
  className = "",
  tilt = true,
  soft = false,
  as = "div",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);

  const rx = useSpring(useTransform(my, [-0.5, 0.5], [4.5, -4.5]), { stiffness: 180, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-4.5, 4.5]), { stiffness: 180, damping: 18 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!tilt || reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    mx.set(px - 0.5);
    my.set(py - 0.5);
    sheenX.set(px * 100);
    sheenY.set(py * 100);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
    sheenX.set(50);
    sheenY.set(50);
  };

  const Tag = motion[as] as typeof motion.div;
  const sheenBg = useTransform(
    [sheenX, sheenY] as never,
    ([x, y]: number[]) =>
      `radial-gradient(420px circle at ${x}% ${y}%, rgba(255,255,255,0.35), transparent 55%)`,
  );

  return (
    <Tag
      ref={ref as never}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={
        tilt && !reduced ? { rotateX: rx, rotateY: ry, transformPerspective: 1200 } : undefined
      }
      className={`relative overflow-hidden ${soft ? "glass-soft" : "glass"} ${className}`}
    >
      {/* Cursor sheen */}
      {tilt && !reduced && (
        <motion.div
          aria-hidden
          style={{ background: sheenBg }}
          className="pointer-events-none absolute inset-0 opacity-70 mix-blend-screen"
        />
      )}
      <div
        className="relative h-full"
        style={tilt && !reduced ? { transform: "translateZ(26px)" } : undefined}
      >
        {children}
      </div>
    </Tag>
  );
}
