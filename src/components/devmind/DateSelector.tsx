import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

export function DateSelector() {
  // Set after mount so the SSR'd HTML never disagrees with the user's local date.
  const [date, setDate] = useState<Date | null>(null);
  useEffect(() => setDate(new Date()), []);
  const day = date ? date.toLocaleDateString("en-US", { weekday: "long" }) : " ";
  const full = date
    ? date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
    : " ";
  const shift = (d: number) => {
    if (!date) return;
    const n = new Date(date);
    n.setDate(n.getDate() + d);
    setDate(n);
  };
  return (
    <div className="flex items-center gap-1 rounded-[13px] border border-[var(--glass-stroke)] bg-[var(--glass-bg-a)] px-1.5 py-1 backdrop-blur-[14px]">
      <button
        onClick={() => shift(-1)}
        aria-label="Previous day"
        className="flex h-7 w-7 items-center justify-center rounded-[9px] text-muted transition-colors hover:bg-white/40 hover:text-green dark:hover:bg-white/10"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <div className="flex min-w-[120px] flex-col items-center leading-tight">
        <span className="text-[12px] font-semibold text-ink">{day}</span>
        <span className="text-[10px] text-muted">{full}</span>
      </div>
      <button
        onClick={() => shift(1)}
        aria-label="Next day"
        className="flex h-7 w-7 items-center justify-center rounded-[9px] text-muted transition-colors hover:bg-white/40 hover:text-green dark:hover:bg-white/10"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}

export function StreakBadge({ days = 0 }: { days?: number }) {
  return (
    <div className="flex items-center gap-2 rounded-[13px] border border-[var(--glass-stroke)] bg-[var(--glass-bg-a)] px-3 py-1.5 backdrop-blur-[14px]">
      <span
        aria-hidden
        className="inline-block h-3 w-3 rotate-45 rounded-[0_60%_60%_60%] bg-gradient-to-br from-green-2 to-green shadow-[0_0_0_3px_color-mix(in_oklab,var(--green)_14%,transparent)]"
      />
      <span className="font-display text-[15px] font-medium text-ink">{days}</span>
      <span className="text-[11px] text-muted">day streak</span>
    </div>
  );
}
