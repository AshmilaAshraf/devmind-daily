import { useState } from "react";
import { RefreshCw, GitCommit } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { GlassPanel } from "./GlassPanel";
import { todayCommits, weeklyCommitData } from "@/lib/data";
import { CountUp } from "./CountUp";

const tooltipStyle = {
  background: "var(--surface)",
  border: "1px solid var(--glass-stroke-soft)",
  borderRadius: 10,
  fontFamily: "Space Mono",
  fontSize: 11,
  color: "var(--ink)",
} as const;

export function CommitsOfTheDay() {
  const [spin, setSpin] = useState(false);
  const total = todayCommits.length;
  const repos = Array.from(new Set(todayCommits.map((c) => c.repo)));
  const grouped = repos.map((r) => ({
    name: r,
    commits: todayCommits.filter((c) => c.repo === r),
  }));
  const weeklyCommits = weeklyCommitData;
  const weekTotal = weeklyCommits.reduce((a, b) => a + b.count, 0);

  return (
    <GlassPanel className="flex h-full flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-[17px] font-semibold tracking-tight text-ink">Commits of the Day</h2>
          <p className="mt-0.5 text-[12px] font-medium text-terra">Synced from GitHub</p>
        </div>
        <button
          onClick={() => {
            setSpin(true);
            setTimeout(() => setSpin(false), 700);
          }}
          aria-label="Refresh"
          className="flex h-9 w-9 items-center justify-center rounded-[11px] border border-[var(--glass-stroke-soft)] bg-white/50 text-muted transition-colors hover:bg-white hover:text-green dark:bg-white/5 dark:hover:bg-white/10"
        >
          <RefreshCw className={`h-4 w-4 ${spin ? "spin-once" : ""}`} />
        </button>
      </div>

      <div className="mt-4 flex items-baseline gap-3.5">
        <span className="font-display text-[60px] font-medium leading-[0.85] tracking-tight text-green">
          <CountUp to={total} />
        </span>
        <div className="flex flex-col">
          <span className="text-[14px] font-semibold text-ink">commits</span>
          <span className="text-[12px] text-muted">across {repos.length} repositories</span>
        </div>
      </div>

      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            This week
          </span>
          <span className="font-mono text-[10px] text-muted">{weekTotal} total</span>
        </div>
        <div className="h-[120px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyCommits} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="commits-today-bar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--green-2)" />
                  <stop offset="100%" stopColor="var(--green)" />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="day"
                tickLine={false}
                axisLine={false}
                tick={{ fill: "var(--muted)", fontSize: 10, fontFamily: "Space Mono" }}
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
                maxBarSize={22}
                fill="url(#commits-today-bar)"
                opacity={0.7}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-3 flex-1 space-y-3">
        {grouped.length === 0 && (
          <p className="font-display text-[14px] italic text-muted">
            No commits yet. The day is young.
          </p>
        )}
        {grouped.map((g) => (
          <div key={g.name} className="min-w-0">
            <div className="mb-1.5 flex items-center gap-2 font-mono text-[11.5px] font-semibold text-ink-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-green" />
              {g.name}
              <span className="text-muted font-normal">· {g.commits.length}</span>
            </div>
            <ul className="space-y-1">
              {g.commits.map((c) => (
                <li
                  key={c.id}
                  className="group flex items-center gap-2 rounded-[8px] px-1.5 py-1 text-[12.5px] hover:bg-white/40 dark:hover:bg-white/5"
                >
                  <GitCommit className="h-3 w-3 shrink-0 text-green/70" />
                  <span className="font-mono text-[10px] text-muted shrink-0 tabular-nums">
                    {c.time}
                  </span>
                  <span className="shrink-0 rounded-[5px] bg-terra/12 px-1.5 py-0.5 font-mono text-[10px] text-terra">
                    {c.sha}
                  </span>
                  <span className="min-w-0 flex-1 break-words text-ink-soft">{c.message}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </GlassPanel>
  );
}
