import { X } from "lucide-react";
import type { LearningEntry as Entry } from "@/lib/types";

export function LearningEntry({
  entry,
  onDelete,
}: {
  entry: Entry;
  onDelete?: (id: string) => void;
}) {
  return (
    <div className="group glass-soft mb-3 flex items-start justify-between gap-4 p-5 sm:gap-8 sm:p-6">
      <div className="min-w-0 flex-1">
        <p className="text-[15px] leading-relaxed text-ink sm:text-[16px]">{entry.content}</p>
        <div className="mt-3 flex flex-wrap gap-1.5 sm:hidden">
          {entry.tags.map((t) => (
            <span
              key={t}
              className="inline-flex items-center rounded-full chip-green px-2 py-0.5 font-mono text-[10px]"
            >
              #{t}
            </span>
          ))}
        </div>
      </div>
      <div className="flex items-start gap-2">
        <div className="hidden flex-col items-end gap-1 sm:flex">
          {entry.tags.map((t) => (
            <span
              key={t}
              className="inline-flex items-center rounded-full chip-green px-2 py-0.5 font-mono text-[10px]"
            >
              #{t}
            </span>
          ))}
        </div>
        {onDelete && (
          <button
            onClick={() => onDelete(entry.id)}
            aria-label="Delete entry"
            className="opacity-0 transition-opacity hover:text-terra group-hover:opacity-100 text-muted"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
