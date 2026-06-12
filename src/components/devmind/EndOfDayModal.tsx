import { AnimatePresence, motion } from "framer-motion";
import { CountUp } from "./CountUp";
import { initialSessions, initialTasks, todayCommits } from "@/lib/data";

export function EndOfDayModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const completed = initialTasks.filter((t) => t.done).length;
  const totalMinutes = initialSessions.reduce((a, s) => a + s.minutes, 0);
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  const today = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const stats = [
    { label: "Commits", value: <CountUp to={todayCommits.length} />, suffix: "shipped" },
    { label: "Focus", value: `${hours}h ${mins}m`, suffix: "of deep work" },
    { label: "Tasks", value: <CountUp to={completed} />, suffix: `of ${initialTasks.length} done` },
    { label: "Mood", value: "-", suffix: "not logged yet" },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/30 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass w-full max-w-xl p-8 sm:p-12"
          >
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-terra">
              {today}
            </p>
            <h2 className="mt-3 font-display text-[32px] font-medium leading-tight tracking-tight text-ink sm:text-[44px]">
              The day, in summary.
            </h2>

            <div className="mt-8 space-y-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.15, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-baseline justify-between border-b border-line pb-3"
                >
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
                    {s.label}
                  </span>
                  <span className="flex items-baseline gap-3">
                    <span className="font-display text-[32px] font-medium leading-none text-green sm:text-[40px]">
                      {s.value}
                    </span>
                    <span className="text-[12px] text-ink-soft sm:text-[13px]">{s.suffix}</span>
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 flex justify-end">
              <button
                onClick={onClose}
                className="rounded-full bg-green px-6 py-2.5 text-[13px] font-medium text-white shadow-[0_8px_20px_-10px_rgba(62,107,79,0.6)] transition-transform hover:scale-[1.02]"
              >
                Close the day
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
