import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState, type KeyboardEvent } from "react";
import { TopNav } from "@/components/devmind/TopNav";
import { LearningEntry } from "@/components/devmind/LearningEntry";
import { pastLearnings } from "@/lib/data";
import type { LearningEntry as Entry } from "@/lib/types";
import { fadeUp, stagger } from "@/lib/motion";
import { Search, Plus, X } from "lucide-react";

export const Route = createFileRoute("/learning-log")({
  head: () => ({
    meta: [
      { title: "Learning log - DevMind" },
      { name: "description", content: "Everything you've learned, in your own words." },
    ],
  }),
  component: Log,
});

function Log() {
  const [entries, setEntries] = useState<Entry[]>(pastLearnings);
  const [query, setQuery] = useState("");
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [addOpen, setAddOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [draftTags, setDraftTags] = useState<string[]>([]);
  const [tagDraft, setTagDraft] = useState("");

  const allTags = useMemo(() => {
    const set = new Set<string>();
    entries.forEach((e) => e.tags.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [entries]);

  const filtered = useMemo(
    () =>
      entries.filter((e) => {
        if (activeTags.length && !activeTags.every((t) => e.tags.includes(t))) return false;
        if (query && !e.content.toLowerCase().includes(query.toLowerCase())) return false;
        return true;
      }),
    [entries, query, activeTags],
  );

  const grouped = useMemo(() => {
    const map = new Map<string, Entry[]>();
    for (const e of filtered) {
      const arr = map.get(e.date) ?? [];
      arr.push(e);
      map.set(e.date, arr);
    }
    return Array.from(map.entries()).sort((a, b) => (a[0] < b[0] ? 1 : -1));
  }, [filtered]);

  const fmtDate = (iso: string) =>
    new Date(iso + "T12:00:00").toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });

  const toggleTag = (t: string) =>
    setActiveTags((arr) => (arr.includes(t) ? arr.filter((x) => x !== t) : [...arr, t]));

  const addDraftTag = (raw: string) => {
    const clean = raw.replace(/^#/, "").trim().toLowerCase();
    if (!clean || draftTags.includes(clean)) return;
    setDraftTags((t) => [...t, clean]);
  };
  const onDraftTagKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addDraftTag(tagDraft);
      setTagDraft("");
    } else if (e.key === "Backspace" && !tagDraft && draftTags.length) {
      setDraftTags((t) => t.slice(0, -1));
    }
  };

  const saveEntry = () => {
    const content = draft.trim();
    if (!content) return;
    const today = new Date().toISOString().slice(0, 10);
    setEntries((arr) => [
      {
        id: crypto.randomUUID(),
        date: today,
        content,
        tags: draftTags.length ? draftTags : ["misc"],
      },
      ...arr,
    ]);
    setDraft("");
    setDraftTags([]);
    setTagDraft("");
    setAddOpen(false);
  };

  return (
    <div className="min-h-screen">
      <TopNav />
      <motion.main
        variants={stagger}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-[860px] px-4 pb-24 pt-8 sm:px-6 sm:pt-12"
      >
        <motion.div variants={fadeUp} className="flex items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terra">
              Learning log
            </p>
            <h1 className="mt-2 font-display text-[34px] font-medium leading-tight tracking-tight text-ink sm:text-[48px]">
              Everything you've <span className="italic text-green">learned.</span>
            </h1>
          </div>
          <button
            onClick={() => setAddOpen((o) => !o)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-semibold transition-all ${
              addOpen
                ? "border border-[var(--glass-stroke-soft)] bg-white/55 text-ink dark:bg-white/10"
                : "bg-green text-white hover:brightness-110"
            }`}
          >
            <Plus className={`h-3.5 w-3.5 transition-transform ${addOpen ? "rotate-45" : ""}`} />
            {addOpen ? "Close" : "New entry"}
          </button>
        </motion.div>

        {/* Add new */}
        <AnimatePresence>
          {addOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="glass mt-6 overflow-hidden p-5 sm:p-6"
            >
              <textarea
                autoFocus
                rows={3}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="What did you learn today?"
                className="w-full resize-none bg-transparent font-display text-[17px] italic leading-relaxed text-ink placeholder:italic placeholder:text-muted focus:outline-none"
              />
              <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[var(--glass-stroke-soft)] pt-3">
                <AnimatePresence initial={false}>
                  {draftTags.map((t) => (
                    <motion.span
                      key={t}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      className="inline-flex items-center gap-1 rounded-full chip-green px-2 py-0.5 font-mono text-[11px]"
                    >
                      #{t}
                      <button onClick={() => setDraftTags((arr) => arr.filter((x) => x !== t))}>
                        <X className="h-2.5 w-2.5" />
                      </button>
                    </motion.span>
                  ))}
                </AnimatePresence>
                <input
                  value={tagDraft}
                  onChange={(e) => setTagDraft(e.target.value)}
                  onKeyDown={onDraftTagKey}
                  placeholder="add tag · enter"
                  className="min-w-[120px] flex-1 bg-transparent font-mono text-[11.5px] text-ink placeholder:text-muted focus:outline-none"
                />
                <button
                  onClick={saveEntry}
                  className="rounded-full bg-green px-4 py-1.5 text-[12px] font-semibold text-white hover:brightness-110"
                >
                  Save
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div variants={fadeUp} className="glass mt-6 p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <Search className="h-4 w-4 text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your past learnings…"
              className="w-full bg-transparent font-display text-[17px] italic text-ink placeholder:italic placeholder:text-muted focus:outline-none"
            />
            {activeTags.length > 0 && (
              <button
                onClick={() => setActiveTags([])}
                className="font-mono text-[11px] text-muted hover:text-terra"
              >
                clear ({activeTags.length})
              </button>
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[var(--glass-stroke-soft)] pt-3">
            <button
              onClick={() => setActiveTags([])}
              className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] transition-colors ${
                activeTags.length === 0
                  ? "chip-green"
                  : "border border-[var(--glass-stroke-soft)] text-muted hover:text-ink"
              }`}
            >
              all
            </button>
            {allTags.map((t) => {
              const on = activeTags.includes(t);
              return (
                <button
                  key={t}
                  onClick={() => toggleTag(t)}
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] transition-colors ${
                    on
                      ? "chip-green"
                      : "border border-[var(--glass-stroke-soft)] text-muted hover:text-ink"
                  }`}
                >
                  #{t}
                </button>
              );
            })}
          </div>
          <p className="mt-2 font-mono text-[10.5px] text-muted">
            {filtered.length} {filtered.length === 1 ? "entry" : "entries"}
            {activeTags.length ? ` · matching all of #${activeTags.join(" #")}` : ""}
          </p>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-10">
          {grouped.length === 0 ? (
            <p className="font-display text-[18px] italic text-muted">
              {entries.length === 0
                ? "Nothing here yet. Write down today's first learning."
                : "Nothing matches. Try fewer tags."}
            </p>
          ) : (
            grouped.map(([date, items]) => (
              <section key={date} className="mb-10">
                <h2 className="mb-3 font-display text-[20px] font-medium text-ink sm:text-[24px]">
                  {fmtDate(date)}
                </h2>
                {items.map((e) => (
                  <LearningEntry
                    key={e.id}
                    entry={e}
                    onDelete={(id) => setEntries((arr) => arr.filter((x) => x.id !== id))}
                  />
                ))}
              </section>
            ))
          )}
        </motion.div>
      </motion.main>
    </div>
  );
}
