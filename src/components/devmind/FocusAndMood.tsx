import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassPanel } from "./GlassPanel";
import { initialSessions, moodOptions, pomodoroGoal } from "@/lib/data";
import type { PomodoroSession } from "@/lib/types";
import { Play, Pause, Square, Star } from "lucide-react";

const PRESETS = [15, 25, 45] as const;
const fmt = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export function FocusAndMood() {
  const [duration, setDuration] = useState<number>(25);
  const [remaining, setRemaining] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [label, setLabel] = useState("");
  const [sessions, setSessions] = useState<PomodoroSession[]>(initialSessions);

  const [mood, setMood] = useState<number | null>(null);
  const [highlight, setHighlight] = useState("");

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setRemaining((r) => Math.max(0, r - 1)), 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (running && remaining === 0) finishSession();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, remaining]);

  const finishSession = () => {
    const now = new Date();
    const start = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    setSessions((arr) => [
      ...arr,
      {
        id: crypto.randomUUID(),
        start,
        minutes: duration,
        label: label.trim() || "Untitled session",
      },
    ]);
    setRunning(false);
    setRemaining(duration * 60);
    setLabel("");
  };

  const onPreset = (m: number) => {
    setDuration(m);
    setRemaining(m * 60);
    setRunning(false);
  };

  const totalMinutes = sessions.reduce((a, s) => a + s.minutes, 0);
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;

  const FULL = duration * 60;
  const progress = 1 - remaining / FULL;
  const r = 50;
  const C = 2 * Math.PI * r;
  const state =
    remaining === 0 ? "Done" : running ? "Focusing" : remaining < FULL ? "Paused" : "Ready";

  return (
    <GlassPanel className="flex h-full min-w-0 flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-[17px] font-semibold tracking-tight text-ink">Focus &amp; Mood</h2>
          <p className="mt-0.5 text-[12px] font-medium text-terra">Pomodoro · {duration} min</p>
        </div>
        <div className="flex gap-1 rounded-[10px] border border-[var(--glass-stroke-soft)] bg-white/40 p-0.5 dark:bg-white/5">
          {PRESETS.map((p) => (
            <button
              key={p}
              onClick={() => onPreset(p)}
              className={`rounded-[7px] px-2 py-1 font-mono text-[10.5px] transition-all ${
                duration === p ? "bg-green text-white" : "text-muted hover:text-ink"
              }`}
            >
              {p}m
            </button>
          ))}
        </div>
      </div>

      {/* Pomodoro */}
      <div className="mt-3 flex items-center gap-4">
        <div className="relative h-[116px] w-[116px] shrink-0">
          <svg viewBox="0 0 120 120" className="h-[116px] w-[116px] -rotate-90">
            <circle
              cx="60"
              cy="60"
              r={r}
              fill="none"
              stroke="color-mix(in oklab, var(--muted) 28%, transparent)"
              strokeWidth="8"
            />
            <motion.circle
              cx="60"
              cy="60"
              r={r}
              fill="none"
              stroke="var(--green)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={C}
              animate={{ strokeDashoffset: C * (1 - progress) }}
              transition={{ duration: 0.9, ease: "linear" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-[26px] font-medium tracking-tight text-green tabular-nums">
              {fmt(remaining)}
            </span>
            <span className="text-[9.5px] uppercase tracking-[0.12em] text-muted">{state}</span>
          </div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <textarea
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="What are you focusing on?"
            rows={1}
            className="textarea-grow input-glass w-full px-2.5 py-1.5 text-[12.5px] leading-relaxed"
          />
          <div className="flex gap-1.5">
            <button
              onClick={() => {
                if (remaining === 0) {
                  setRemaining(FULL);
                  setRunning(false);
                  return;
                }
                setRunning((v) => !v);
              }}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-[10px] px-3 py-1.5 text-[12px] font-semibold transition-all ${
                running
                  ? "border border-[var(--glass-stroke-soft)] bg-white/55 text-ink dark:bg-white/10"
                  : "bg-green text-white shadow-[0_8px_20px_-10px_color-mix(in_oklab,var(--green)_70%,transparent)] hover:brightness-110"
              }`}
            >
              {running ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3 fill-current" />}
              {running ? "Pause" : remaining < FULL ? "Resume" : "Start"}
            </button>
            {remaining < FULL && (
              <button
                onClick={finishSession}
                className="flex items-center justify-center rounded-[10px] border border-[var(--glass-stroke-soft)] bg-white/55 px-2.5 py-1.5 text-ink-soft hover:text-terra dark:bg-white/5"
                aria-label="End early"
              >
                <Square className="h-3 w-3" />
              </button>
            )}
          </div>
          <div className="flex items-baseline justify-between leading-tight">
            <span className="font-display text-[20px] font-medium text-ink">
              {hours}h {mins}m
            </span>
            <span className="text-[11px] text-muted">
              {sessions.length}/{pomodoroGoal} pomos
            </span>
          </div>
          <div className="flex gap-1">
            {Array.from({ length: pomodoroGoal }).map((_, i) => (
              <span
                key={i}
                className={`h-1.5 flex-1 rounded-full ${
                  i < sessions.length
                    ? "bg-gradient-to-r from-green-2 to-green"
                    : "bg-[color-mix(in_oklab,var(--muted)_25%,transparent)]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Sessions log */}
      <div className="mt-3 rounded-[12px] border border-[var(--glass-stroke-soft)] bg-white/35 p-2.5 dark:bg-white/5">
        <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-terra">
          Sessions today
        </p>
        <ul className="space-y-1">
          <AnimatePresence initial={false}>
            {sessions.map((s) => (
              <motion.li
                key={s.id}
                layout
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="grid min-w-0 grid-cols-[38px_minmax(0,1fr)_auto] items-start gap-2 rounded-[8px] px-1 py-0.5 text-[11.5px] transition-colors hover:bg-white/35 dark:hover:bg-white/5"
              >
                <span className="font-mono text-[10px] tabular-nums leading-relaxed text-muted">
                  {s.start}
                </span>
                <span className="min-w-0 whitespace-pre-wrap break-words leading-relaxed text-ink-soft">
                  {s.label}
                </span>
                <span className="shrink-0 rounded-full chip-green px-2 py-0.5 text-center font-mono text-[10px] leading-none whitespace-nowrap">
                  {s.minutes}m
                </span>
              </motion.li>
            ))}
            {sessions.length === 0 && (
              <li className="text-[11.5px] italic text-muted">
                No sessions yet - start the timer.
              </li>
            )}
          </AnimatePresence>
        </ul>
      </div>

      {/* Mood */}
      <div className="mt-3">
        <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-terra">
          How did today feel?
        </p>
        <div className="flex gap-1.5">
          {moodOptions.map((m) => {
            const active = m.value === mood;
            return (
              <button
                key={m.value}
                onClick={() => setMood(m.value)}
                aria-label={m.label}
                className={`relative flex h-9 flex-1 items-center justify-center rounded-[10px] border text-[17px] transition-all ${
                  active
                    ? "border-transparent bg-white shadow-[0_0_0_2px_var(--green),0_8px_18px_-10px_color-mix(in_oklab,var(--green)_55%,transparent)] -translate-y-0.5 dark:bg-white/15"
                    : "border-[var(--glass-stroke-soft)] bg-white/40 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 hover:-translate-y-0.5 dark:bg-white/5"
                }`}
              >
                {m.emoji}
              </button>
            );
          })}
        </div>
      </div>

      {/* Reflection - highlight only */}
      <div className="mt-3">
        <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-terra">
          - Reflection
        </p>
        <div className="rounded-[12px] border border-[var(--glass-stroke-soft)] bg-white/45 p-2.5 dark:bg-white/5">
          <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-terra">
            <Star className="h-2.5 w-2.5 fill-current" /> Highlight of the day
          </p>
          <textarea
            value={highlight}
            onChange={(e) => setHighlight(e.target.value)}
            placeholder="Best part of the day…"
            rows={2}
            className="textarea-grow mt-1 block w-full min-w-0 max-w-full bg-transparent font-display text-[12.5px] italic leading-snug text-ink placeholder:text-muted focus:outline-none"
            style={{ overflowWrap: "anywhere", wordBreak: "break-word" }}
          />
        </div>
      </div>
    </GlassPanel>
  );
}
