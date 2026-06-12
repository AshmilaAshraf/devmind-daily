import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Github, ArrowRight, Sparkles, Sun, Moon, CircleDot, ChevronDown } from "lucide-react";
import { GlassPanel } from "@/components/devmind/GlassPanel";
import { SunMark } from "@/components/devmind/SunMark";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DevMind - A quiet place for loud thinking" },
      {
        name: "description",
        content: "A daily companion for developers who want to do less, but better.",
      },
      { property: "og:title", content: "DevMind - A quiet place for loud thinking" },
      {
        property: "og:description",
        content: "A daily companion for developers who want to do less, but better.",
      },
    ],
  }),
  component: Landing,
});

const features = [
  {
    label: "Daily",
    title: "A page, not a panel.",
    body: "DevMind opens to a single quiet page each morning. Set an intention, watch your commits land, take focus seriously.",
  },
  {
    label: "Focus",
    title: "A timer that breathes.",
    body: "Start a session and the rest of the interface fades away. The circle inhales and exhales with you.",
  },
  {
    label: "Growth",
    title: "Learning, in your own words.",
    body: "Every day you write a sentence about what you learned, tag it, and let it stack into a craft.",
  },
];

function HeroVisual() {
  return (
    <div className="relative aspect-square w-full max-w-[440px]" style={{ perspective: 1400 }}>
      {/* Big sun */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-[12%] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 35% 35%, var(--sun) 0%, var(--terra) 55%, transparent 75%)",
          filter: "blur(2px)",
          boxShadow: "0 30px 80px -20px color-mix(in oklab, var(--terra) 50%, transparent)",
        }}
      />
      <motion.div
        animate={{ scale: [1, 1.06, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
        className="absolute inset-[6%] rounded-full border border-[color-mix(in_oklab,var(--sun)_60%,transparent)]"
      />

      {/* Floating glass tiles */}
      <motion.div
        initial={{ opacity: 0, y: 20, rotate: -8 }}
        animate={{ opacity: 1, y: 0, rotate: -6 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="absolute left-0 top-[18%] w-[55%]"
        style={{ transform: "rotate(-6deg)" }}
      >
        <GlassPanel className="p-4" tilt={false}>
          <div className="flex items-center gap-2">
            <Sun className="h-3 w-3 text-terra" />
            <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-terra">
              Today's intention
            </span>
          </div>
          <p className="mt-1.5 font-display text-[14px] italic leading-snug text-ink">
            Ship the focus overlay.
          </p>
        </GlassPanel>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30, rotate: 8 }}
        animate={{ opacity: 1, y: 0, rotate: 5 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="absolute right-0 top-[8%] w-[48%]"
        style={{ transform: "rotate(5deg)" }}
      >
        <GlassPanel className="p-4" tilt={false}>
          <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-terra">Focus</p>
          <div className="mt-1 font-display text-[28px] font-medium leading-none tracking-tight text-green">
            1h 42m
          </div>
          <div className="mt-2 flex gap-1">
            {[1, 1, 1, 0, 0, 0].map((v, i) => (
              <span
                key={i}
                className={`h-1 flex-1 rounded-full ${v ? "bg-green" : "bg-muted/30"}`}
              />
            ))}
          </div>
        </GlassPanel>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="absolute bottom-[6%] left-[10%] w-[60%]"
      >
        <GlassPanel className="p-4" tilt={false}>
          <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-terra">Streak</p>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="font-display text-[34px] font-medium leading-none tracking-tight text-green">
              23
            </span>
            <span className="font-display text-[12px] italic text-ink-soft">days</span>
          </div>
          <div className="mt-2 flex gap-0.5">
            {Array.from({ length: 14 }).map((_, i) => (
              <span
                key={i}
                className={`h-2 w-2 rounded-[2px] ${i < 11 ? "bg-green" : "bg-muted/25"}`}
              />
            ))}
          </div>
        </GlassPanel>
      </motion.div>

      {/* Floating dots */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[12%] bottom-[20%] flex h-10 w-10 items-center justify-center rounded-full bg-white/70 shadow-lg backdrop-blur dark:bg-white/10"
      >
        <Sparkles className="h-4 w-4 text-terra" />
      </motion.div>
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[40%] top-[55%] flex h-7 w-7 items-center justify-center rounded-full bg-white/70 shadow-md backdrop-blur dark:bg-white/10"
      >
        <CircleDot className="h-3 w-3 text-green" />
      </motion.div>
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[55%] top-[2%] flex h-8 w-8 items-center justify-center rounded-full bg-white/70 shadow-md backdrop-blur dark:bg-white/10"
      >
        <Moon className="h-3.5 w-3.5 text-ink-soft" />
      </motion.div>
    </div>
  );
}

function Landing() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-[1280px] items-center justify-between px-4 pt-6 sm:px-6 sm:pt-8">
        <div className="flex items-center gap-2.5">
          <SunMark size={28} />
          <span className="text-[20px] font-semibold tracking-tight text-ink">
            Dev<span className="font-display italic font-medium">Mind</span>
          </span>
        </div>
        <Link
          to="/dashboard"
          className="group inline-flex items-center gap-2 text-[13px] font-medium text-ink-soft transition-colors hover:text-green"
        >
          See the dashboard
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-[1280px] px-4 pb-20 pt-12 sm:px-6 sm:pt-20 md:pb-28">
        <div className="grid items-center gap-10 md:grid-cols-[1.15fr_1fr] md:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terra">
              Developer · daily · deliberate
            </p>
            <h1 className="mt-5 font-display text-[44px] font-normal leading-[1.02] tracking-[-0.02em] text-ink sm:text-[64px] md:text-[80px] lg:text-[92px]">
              A quiet place for <span className="italic text-green">loud thinking.</span>
            </h1>
            <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-ink-soft sm:text-[17px]">
              DevMind is a daily companion for developers who want to do less, but better. Set the
              intention. Track the focus. Notice the growth.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/login"
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-ink px-7 py-3.5 text-[13.5px] font-medium text-paper"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-green to-green-2 transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <Github className="relative h-4 w-4" />
                <span className="relative">Continue with GitHub</span>
              </Link>
              <Link
                to="/dashboard"
                className="text-[13.5px] font-medium text-ink-soft transition-colors hover:text-green"
              >
                or just look around →
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="flex justify-center md:justify-end"
          >
            <HeroVisual />
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-6 flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-1"
          >
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
              Scroll
            </span>
            <ChevronDown className="h-3 w-3 text-muted" />
          </motion.div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-[1280px] px-4 pb-28 sm:px-6">
        <div className="grid gap-5 md:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <GlassPanel className="h-full p-7">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-terra">
                  {f.label}
                </span>
                <h2 className="mt-3 font-display text-[26px] font-medium leading-tight tracking-tight text-ink sm:text-[30px]">
                  {f.title}
                </h2>
                <p className="mt-3 text-[14.5px] leading-relaxed text-ink-soft">{f.body}</p>
              </GlassPanel>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <SunMark size={20} />
            <p className="font-mono text-[11px] text-muted">DevMind · 2026</p>
          </div>
          <p className="font-mono text-[11px] text-muted">
            Made for developers who notice the small things.
          </p>
        </div>
      </footer>
    </div>
  );
}
