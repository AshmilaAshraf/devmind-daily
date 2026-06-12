import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Area,
  AreaChart,
} from "recharts";
import { TopNav } from "@/components/devmind/TopNav";
import { GlassPanel } from "@/components/devmind/GlassPanel";
import {
  currentStreak,
  last30Days,
  weeklyCommitData,
  monthlyCommitData,
  yearlyCommitData,
  weeklyFocusData,
  monthlyFocusData,
  yearlyFocusData,
  weeklyMoodData,
  monthlyMoodData,
  yearlyMoodData,
} from "@/lib/data";

export const Route = createFileRoute("/metrics")({
  head: () => ({
    meta: [
      { title: "Metrics - DevMind" },
      { name: "description", content: "Your work, made visible." },
    ],
  }),
  component: Metrics,
});

type Period = "week" | "month" | "year";

const EASE = [0.16, 1, 0.3, 1] as const;
const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE, delay: 0.05 + i * 0.06 },
  }),
} as const;

function PeriodToggle({ value, onChange }: { value: Period; onChange: (p: Period) => void }) {
  return (
    <div className="flex gap-0.5 rounded-[10px] border border-[var(--glass-stroke-soft)] bg-white/40 p-0.5 dark:bg-white/5">
      {(["week", "month", "year"] as const).map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={`rounded-[7px] px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] transition-all ${
            value === p ? "bg-green text-white" : "text-muted hover:text-ink"
          }`}
        >
          {p}
        </button>
      ))}
    </div>
  );
}

const tooltipStyle = {
  background: "var(--surface)",
  border: "1px solid var(--glass-stroke-soft)",
  borderRadius: 10,
  fontFamily: "Space Mono",
  fontSize: 11,
  color: "var(--ink)",
} as const;

function StreakCard() {
  return (
    <GlassPanel className="h-full min-w-0 p-4" tilt={false}>
      <div className="flex h-full min-h-0 flex-col">
        <div className="flex min-w-0 items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-terra">Streak</p>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="font-display text-[34px] font-medium leading-none tracking-tight text-green sm:text-[38px]">
                {currentStreak}
              </span>
              <span className="font-display text-[14px] italic text-ink-soft">days strong</span>
            </div>
          </div>
          <span className="font-mono text-[10px] text-muted">last 30d</span>
        </div>
        <div
          className="mt-auto grid gap-1 pt-3"
          style={{ gridTemplateColumns: "repeat(15, minmax(0, 1fr))" }}
        >
          {last30Days.map((on, i) => (
            <div
              key={i}
              className={`aspect-square rounded-[3px] transition-colors ${
                on
                  ? "bg-gradient-to-br from-green-2 to-green"
                  : "bg-[color-mix(in_oklab,var(--muted)_18%,transparent)]"
              }`}
              title={`Day ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </GlassPanel>
  );
}

function CommitsCard({ period }: { period: Period }) {
  const data =
    period === "week"
      ? weeklyCommitData
      : period === "month"
        ? monthlyCommitData
        : yearlyCommitData;
  const total = data.reduce((a, b) => a + b.count, 0);
  return (
    <GlassPanel className="h-full min-w-0 p-4" tilt={false}>
      <div className="flex h-full min-h-0 flex-col">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-terra">Commits</p>
        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="font-display text-[34px] font-medium leading-none tracking-tight text-green sm:text-[38px]">
            {total}
          </span>
          <span className="font-display text-[13px] italic text-ink-soft">this {period}</span>
        </div>
        <div className="mt-2 min-h-0 flex-1">
          <ResponsiveContainer width="100%" height="100%" debounce={180}>
            <BarChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
              <XAxis
                dataKey="day"
                tickLine={false}
                axisLine={false}
                tick={{ fill: "var(--muted)", fontSize: 10, fontFamily: "Space Mono" }}
                interval={period === "month" ? 4 : 0}
              />
              <YAxis hide />
              <Tooltip
                cursor={false}
                contentStyle={tooltipStyle}
                formatter={(v) => [`${v}`, "commits"]}
              />
              <Bar
                dataKey="count"
                radius={[6, 6, 0, 0]}
                minPointSize={4}
                fill="var(--green-2)"
                opacity={0.62}
                animationDuration={600}
                animationEasing="ease-out"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </GlassPanel>
  );
}

function FocusCard({ period }: { period: Period }) {
  const data =
    period === "week" ? weeklyFocusData : period === "month" ? monthlyFocusData : yearlyFocusData;
  const total = data.reduce((a, b) => a + b.minutes, 0);
  const h = Math.floor(total / 60);
  const m = total % 60;
  return (
    <GlassPanel className="h-full min-w-0 p-4" tilt={false}>
      <div className="flex h-full min-h-0 flex-col">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-terra">Focus</p>
        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="font-display text-[34px] font-medium leading-none tracking-tight text-green sm:text-[38px]">
            {h}h <span className="text-ink">{m}m</span>
          </span>
        </div>
        <div className="mt-2 min-h-0 flex-1">
          <ResponsiveContainer width="100%" height="100%" debounce={180}>
            <BarChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="focus-bar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--green-2)" />
                  <stop offset="100%" stopColor="var(--green)" />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="day"
                tickLine={false}
                axisLine={false}
                tick={{ fill: "var(--muted)", fontSize: 10, fontFamily: "Space Mono" }}
                interval={period === "month" ? 4 : 0}
              />
              <YAxis hide />
              <Tooltip
                cursor={false}
                contentStyle={tooltipStyle}
                formatter={(v) => [`${v} min`, "focus"]}
              />
              <Bar
                dataKey="minutes"
                radius={[6, 6, 0, 0]}
                fill="url(#focus-bar)"
                minPointSize={4}
                animationDuration={600}
                animationEasing="ease-out"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </GlassPanel>
  );
}

function MoodCard({ period }: { period: Period }) {
  const data =
    period === "week" ? weeklyMoodData : period === "month" ? monthlyMoodData : yearlyMoodData;
  const logged = data.filter((d) => d.mood > 0);
  const avg = logged.length
    ? (logged.reduce((a, b) => a + b.mood, 0) / logged.length).toFixed(1)
    : "-";
  return (
    <GlassPanel className="h-full min-w-0 p-4" tilt={false}>
      <div className="flex h-full min-h-0 flex-col">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-terra">Mood</p>
        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="font-display text-[34px] font-medium leading-none tracking-tight text-terra sm:text-[38px]">
            {avg}
          </span>
          <span className="font-display text-[13px] italic text-ink-soft">avg this {period}</span>
        </div>
        <div className="mt-2 min-h-0 flex-1">
          <ResponsiveContainer width="100%" height="100%" debounce={180}>
            <AreaChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="mood-area-m" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--terra)" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="var(--terra)" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="day"
                tickLine={false}
                axisLine={false}
                tick={{ fill: "var(--muted)", fontSize: 10, fontFamily: "Space Mono" }}
                interval={period === "month" ? 4 : 0}
              />
              <YAxis hide domain={[1, 5]} />
              <Tooltip cursor={{ stroke: "var(--line)" }} contentStyle={tooltipStyle} />
              <Area
                type="monotone"
                dataKey="mood"
                stroke="var(--terra)"
                strokeWidth={3}
                fill="url(#mood-area-m)"
                dot={{ r: 3, fill: "var(--terra)", stroke: "var(--surface)", strokeWidth: 1.5 }}
                activeDot={{ r: 5 }}
                animationDuration={600}
                animationEasing="ease-out"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </GlassPanel>
  );
}

function Metrics() {
  const [period, setPeriod] = useState<Period>("week");
  const subtitle = useMemo(
    () => (period === "week" ? "this week" : period === "month" ? "this month" : "this year"),
    [period],
  );

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <TopNav />
      <main className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col overflow-hidden px-4 pb-5 pt-3 sm:px-8">
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mb-4 flex flex-wrap items-end justify-between gap-3"
        >
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-terra">
              Metrics · {subtitle}
            </p>
            <h1 className="mt-0.5 font-display text-[24px] font-medium leading-[0.95] tracking-tight text-ink sm:text-[30px]">
              Your work, made <span className="italic text-green">visible.</span>
            </h1>
          </div>
          <PeriodToggle value={period} onChange={setPeriod} />
        </motion.div>

        <div className="metrics-grid grid min-h-0 flex-1 gap-3 pb-1 sm:grid-cols-2 sm:grid-rows-2 sm:gap-4">
          <motion.div
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="h-full min-h-0 min-w-0"
          >
            <StreakCard />
          </motion.div>
          <motion.div
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="h-full min-h-0 min-w-0"
          >
            <CommitsCard period={period} />
          </motion.div>
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="h-full min-h-0 min-w-0"
          >
            <FocusCard period={period} />
          </motion.div>
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="h-full min-h-0 min-w-0"
          >
            <MoodCard period={period} />
          </motion.div>
        </div>
      </main>
    </div>
  );
}
