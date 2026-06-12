import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { todayDistractions } from "@/lib/data";
import { Target, ZapOff, X } from "lucide-react";

export function IntentionStrip() {
  const [intention, setIntention] = useState("");
  const [distractions, setDistractions] = useState(todayDistractions);
  const [draft, setDraft] = useState("");
  const [noteDraft, setNoteDraft] = useState("");

  const add = (e: FormEvent) => {
    e.preventDefault();
    const v = draft.trim();
    if (!v) return;
    const now = new Date();
    const t = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    setDistractions((arr) => [
      ...arr,
      { id: crypto.randomUUID(), time: t, source: v, note: noteDraft.trim() || undefined },
    ]);
    setDraft("");
    setNoteDraft("");
  };

  const remove = (id: string) => setDistractions((arr) => arr.filter((d) => d.id !== id));

  return (
    <div className="grid min-w-0 grid-cols-1 gap-3 lg:grid-cols-[1.3fr_1fr]">
      {/* Intention */}
      <div className="glass-soft flex min-w-0 flex-col gap-2 px-4 py-4 sm:px-5">
        <div className="flex items-center gap-2">
          <Target className="h-4 w-4 shrink-0 text-terra" />
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-terra">
            Today's Intention
          </span>
        </div>
        <textarea
          value={intention}
          onChange={(e) => setIntention(e.target.value)}
          placeholder="What's today about?"
          rows={1}
          className="textarea-grow w-full min-w-0 bg-transparent font-display text-[18px] italic leading-snug text-ink placeholder:italic placeholder:text-muted focus:outline-none"
        />
      </div>

      {/* Distractions */}
      <div className="glass-soft flex min-w-0 flex-col px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <ZapOff className="h-4 w-4 shrink-0 text-terra" />
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-terra">
            Distractions
          </span>
          <span className="font-mono text-[10.5px] text-muted">· {distractions.length} today</span>
        </div>
        <div className="mt-1.5 flex min-h-[24px] flex-wrap items-center gap-1.5">
          <AnimatePresence initial={false}>
            {distractions.map((d) => (
              <motion.span
                key={d.id}
                layout
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                className="group inline-flex items-center gap-1.5 rounded-full chip-soft px-2 py-0.5 font-mono text-[10.5px]"
                title={d.note}
              >
                <span className="h-1 w-1 rounded-full bg-terra-2" />
                {d.time} · {d.source}
                <button
                  onClick={() => remove(d.id)}
                  className="opacity-0 transition-opacity group-hover:opacity-100"
                  aria-label="Remove"
                >
                  <X className="h-2.5 w-2.5" />
                </button>
              </motion.span>
            ))}
          </AnimatePresence>
        </div>
        <form
          onSubmit={add}
          className="mt-1.5 flex min-w-0 flex-wrap gap-1.5 border-t border-[var(--glass-stroke-soft)] pt-1.5 sm:flex-nowrap"
        >
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="+ source"
            className="w-[110px] min-w-0 bg-transparent text-[12.5px] text-ink placeholder:text-muted focus:outline-none"
          />
          <input
            value={noteDraft}
            onChange={(e) => setNoteDraft(e.target.value)}
            placeholder="note (optional)"
            className="min-w-[120px] flex-1 bg-transparent text-[12.5px] text-ink placeholder:text-muted focus:outline-none"
          />
          <button type="submit" className="font-mono text-[11px] text-green hover:underline">
            log
          </button>
        </form>
      </div>
    </div>
  );
}
