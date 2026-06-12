import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { SunMark } from "./SunMark";
import { Menu, User, X } from "lucide-react";
import { DateSelector, StreakBadge } from "./DateSelector";
import { currentStreak } from "@/lib/data";

const navItems = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/metrics", label: "Metrics" },
  { to: "/learning-log", label: "Learning Log" },
] as const;

export function TopNav({ showDate = false }: { showDate?: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-30 shrink-0">
      <div className="mx-auto flex max-w-[1480px] flex-wrap items-center gap-3 px-4 py-3 sm:gap-5 sm:px-6">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5">
          <SunMark size={28} />
          <span className="text-[20px] font-semibold tracking-tight text-ink">
            Dev<span className="font-display italic font-medium">Mind</span>
          </span>
        </Link>

        {/* Nav */}
        <nav className="ml-2 hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`rounded-[10px] px-3.5 py-2 text-[13.5px] transition-colors ${
                  active
                    ? "font-semibold text-green bg-[var(--glass-bg-a)] shadow-[inset_0_0_0_1px_var(--glass-stroke)] backdrop-blur-[14px]"
                    : "text-muted hover:bg-white/40 hover:text-ink dark:hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          {showDate && (
            <div className="hidden md:block">
              <DateSelector />
            </div>
          )}
          {showDate && (
            <div className="hidden text-green md:block">
              <StreakBadge days={currentStreak} />
            </div>
          )}
          <ThemeToggle />
          <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-terra-2 to-green-2 text-white shadow-[0_0_0_1px_var(--glass-stroke),0_6px_18px_-8px_color-mix(in_oklab,var(--green)_50%,transparent)] sm:flex">
            <User className="h-4 w-4" />
          </div>
          <button
            onClick={() => setOpen((o) => !o)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink-soft hover:text-ink md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mx-auto max-w-[1480px] px-4 pb-2 md:hidden">
          <div className="glass flex flex-col gap-1 p-3">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-[15px] font-medium text-ink-soft hover:bg-green/10 hover:text-green"
                activeProps={{ className: "bg-green/10 text-green" }}
              >
                {item.label}
              </Link>
            ))}
            {showDate && (
              <div className="mt-2 flex items-center justify-between gap-2">
                <DateSelector />
                <StreakBadge days={currentStreak} />
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
