import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassPanel } from "./GlassPanel";
import { initialTasks } from "@/lib/data";
import type { Task } from "@/lib/types";
import { Sun, CircleDot, Moon, Plus, X } from "lucide-react";

type Block = "morning" | "afternoon" | "evening";
const blocks: { key: Block; label: string; Icon: typeof Sun; hint: string }[] = [
  { key: "morning", label: "Morning", Icon: Sun, hint: "06–12" },
  { key: "afternoon", label: "Afternoon", Icon: CircleDot, hint: "12–18" },
  { key: "evening", label: "Evening", Icon: Moon, hint: "18–24" },
];

export function TaskPlanner() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [drafts, setDrafts] = useState<Record<Block, string>>({
    morning: "",
    afternoon: "",
    evening: "",
  });
  const [tagDrafts, setTagDrafts] = useState<Record<Block, string>>({
    morning: "",
    afternoon: "",
    evening: "",
  });
  const [openBlock, setOpenBlock] = useState<Block | null>(null);

  const stats = useMemo(() => {
    const done = tasks.filter((t) => t.done).length;
    return { done, total: tasks.length, pct: tasks.length ? done / tasks.length : 0 };
  }, [tasks]);

  const r = 19;
  const C = 2 * Math.PI * r;

  const toggle = (id: string) =>
    setTasks((arr) => arr.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const remove = (id: string) => setTasks((arr) => arr.filter((t) => t.id !== id));

  const addToBlock = (block: Block) => {
    const text = drafts[block].trim();
    if (!text) return;
    const tag = tagDrafts[block].replace(/^#/, "").trim().toLowerCase() || undefined;
    setTasks((arr) => [...arr, { id: crypto.randomUUID(), text, done: false, block, tag }]);
    setDrafts((d) => ({ ...d, [block]: "" }));
    setTagDrafts((d) => ({ ...d, [block]: "" }));
  };

  return (
    <GlassPanel className="flex h-full flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-[17px] font-semibold tracking-tight text-ink">Task Planner</h2>
          <p className="mt-0.5 text-[12px] font-medium text-terra">Time-blocked for the day</p>
        </div>
        <div className="relative h-11 w-11 shrink-0">
          <svg viewBox="0 0 44 44" className="h-11 w-11 -rotate-90">
            <circle
              cx="22"
              cy="22"
              r={r}
              fill="none"
              stroke="color-mix(in oklab, var(--muted) 30%, transparent)"
              strokeWidth="4"
            />
            <motion.circle
              cx="22"
              cy="22"
              r={r}
              fill="none"
              stroke="var(--green)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={C}
              animate={{ strokeDashoffset: C * (1 - stats.pct) }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center font-display text-[12px] font-medium text-green">
            {stats.done}/{stats.total}
          </span>
        </div>
      </div>

      <div className="mt-4 flex-1 space-y-4">
        {blocks.map((b) => {
          const items = tasks.filter((t) => t.block === b.key);
          const isOpen = openBlock === b.key;
          const blockDone = items.filter((t) => t.done).length;
          return (
            <div key={b.key}>
              <div className="mb-1.5 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-terra">
                  <b.Icon className="h-3 w-3" />
                  {b.label}
                  <span className="font-mono text-[9.5px] font-normal text-muted">· {b.hint}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-muted">
                    {blockDone}/{items.length}
                  </span>
                  <button
                    onClick={() => setOpenBlock(isOpen ? null : b.key)}
                    aria-label={`Add to ${b.label}`}
                    className={`flex h-5 w-5 items-center justify-center rounded-[6px] border transition-all ${
                      isOpen
                        ? "border-transparent bg-green text-white rotate-45"
                        : "border-[var(--glass-stroke-soft)] bg-white/55 text-green hover:border-green dark:bg-white/5"
                    }`}
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              </div>

              <ul className="flex flex-col gap-0.5">
                <AnimatePresence initial={false}>
                  {items.map((t) => (
                    <motion.li
                      key={t.id}
                      layout
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="group flex items-center gap-2.5 rounded-[10px] px-2 py-1.5 text-[13.5px] text-ink transition-colors hover:bg-white/50 dark:hover:bg-white/5"
                    >
                      <button
                        onClick={() => toggle(t.id)}
                        className={`relative flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[6px] border transition-all ${
                          t.done
                            ? "border-green bg-green text-white"
                            : "border-[color:var(--muted-2)]/60 bg-white/40 dark:bg-white/5"
                        }`}
                      >
                        {t.done && (
                          <svg viewBox="0 0 12 12" className="h-2.5 w-2.5">
                            <path
                              d="M2 6.5L5 9.5L10 3.5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                      </button>
                      <span
                        onClick={() => toggle(t.id)}
                        className={`min-w-0 flex-1 cursor-pointer break-words transition-colors ${t.done ? "text-muted line-through" : ""}`}
                      >
                        {t.text}
                      </span>
                      {t.tag && (
                        <span
                          className={`shrink-0 font-mono text-[10.5px] ${t.done ? "text-muted opacity-50" : "text-terra"}`}
                        >
                          #{t.tag}
                        </span>
                      )}
                      <button
                        onClick={() => remove(t.id)}
                        className="opacity-0 transition-opacity group-hover:opacity-100 text-muted hover:text-terra"
                        aria-label="Remove"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </motion.li>
                  ))}
                </AnimatePresence>
                {items.length === 0 && !isOpen && (
                  <li className="px-2 py-1 font-display text-[12.5px] italic text-muted">Empty.</li>
                )}
              </ul>

              <AnimatePresence>
                {isOpen && (
                  <motion.form
                    initial={{ opacity: 0, y: -4, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    onSubmit={(e) => {
                      e.preventDefault();
                      addToBlock(b.key);
                    }}
                    className="mt-2 flex gap-1.5 px-1"
                  >
                    <input
                      autoFocus
                      value={drafts[b.key]}
                      onChange={(e) => setDrafts((d) => ({ ...d, [b.key]: e.target.value }))}
                      placeholder={`What for the ${b.label.toLowerCase()}?`}
                      className="input-glass flex-1 px-2.5 py-1.5 text-[12.5px]"
                    />
                    <input
                      value={tagDrafts[b.key]}
                      onChange={(e) => setTagDrafts((d) => ({ ...d, [b.key]: e.target.value }))}
                      placeholder="tag"
                      className="input-glass w-[72px] px-2 py-1.5 font-mono text-[11px]"
                    />
                    <button
                      type="submit"
                      className="flex h-[30px] w-[30px] items-center justify-center rounded-[10px] bg-green text-white hover:brightness-110"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </GlassPanel>
  );
}
