import { useState, type KeyboardEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen } from "lucide-react";

export function LearningStrip({ onEndDay }: { onEndDay: () => void }) {
  const [text, setText] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagDraft, setTagDraft] = useState("");

  const addTag = (raw: string) => {
    const clean = raw.replace(/^#/, "").trim().toLowerCase();
    if (!clean || tags.includes(clean)) return;
    setTags((t) => [...t, clean]);
  };
  const onTagKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(tagDraft);
      setTagDraft("");
    } else if (e.key === "Backspace" && !tagDraft && tags.length) {
      setTags((t) => t.slice(0, -1));
    }
  };

  return (
    <div className="glass-soft flex flex-col items-stretch gap-3 px-4 py-4 sm:flex-row sm:items-center sm:gap-5 sm:px-5">
      <div className="flex flex-1 flex-col gap-1.5">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 shrink-0 text-terra" />
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-terra">
            Today's Learning
          </span>
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What did you learn today?"
          rows={1}
          className="textarea-grow w-full min-w-0 bg-transparent font-display text-[17px] italic leading-snug text-ink placeholder:italic placeholder:text-muted focus:outline-none"
        />
      </div>
      <div className="flex flex-wrap items-center gap-1.5 border-t border-[var(--glass-stroke-soft)] pt-2.5 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
        <AnimatePresence initial={false}>
          {tags.map((t) => (
            <motion.span
              key={t}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              className="inline-flex items-center rounded-full chip-green px-2 py-0.5 font-mono text-[10.5px]"
            >
              #{t}
            </motion.span>
          ))}
        </AnimatePresence>
        <input
          value={tagDraft}
          onChange={(e) => setTagDraft(e.target.value)}
          onKeyDown={onTagKey}
          placeholder="+ tag"
          className="w-[60px] bg-transparent font-mono text-[11px] text-ink placeholder:text-muted focus:outline-none"
        />
      </div>
      <button
        onClick={onEndDay}
        className="group relative shrink-0 overflow-hidden rounded-full bg-ink px-5 py-2 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-paper transition-transform hover:scale-[1.02]"
      >
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-terra to-sun transition-transform duration-500 ease-out group-hover:translate-x-0" />
        <span className="relative">End the day</span>
      </button>
    </div>
  );
}
