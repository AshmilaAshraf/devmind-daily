import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { TopNav } from "@/components/devmind/TopNav";
import { TaskPlanner } from "@/components/devmind/TaskPlanner";
import { CommitsOfTheDay } from "@/components/devmind/CommitsOfTheDay";
import { FocusAndMood } from "@/components/devmind/FocusAndMood";
import { IntentionStrip } from "@/components/devmind/IntentionStrip";
import { LearningStrip } from "@/components/devmind/LearningStrip";
import { EndOfDayModal } from "@/components/devmind/EndOfDayModal";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Today - DevMind" },
      { name: "description", content: "Your daily editorial dashboard." },
    ],
  }),
  component: Dashboard,
});

const EASE = [0.16, 1, 0.3, 1] as const;
const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE, delay: 0.05 + i * 0.06 },
  }),
} as const;

function Greeting() {
  // Set after mount so the SSR'd HTML never disagrees with the user's local date.
  const [date, setDate] = useState<Date | null>(null);
  useEffect(() => setDate(new Date()), []);
  const day = date ? date.toLocaleDateString("en-US", { weekday: "long" }) : " ";
  const full = date
    ? date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
    : "";
  const hour = date ? date.getHours() : 9;
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terra">
          {date ? `${greeting} · ${full}` : " "}
        </p>
        <h1 className="mt-1 font-display text-[34px] font-medium leading-[0.95] tracking-tight text-ink sm:text-[44px]">
          {day}.
        </h1>
      </div>
      <p className="max-w-md text-[13.5px] leading-relaxed text-ink-soft sm:text-right">
        A clean page. Set the intention, and let the day stack.
      </p>
    </div>
  );
}

function Dashboard() {
  const [eodOpen, setEodOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <TopNav showDate />
      <main className="mx-auto w-full max-w-[1480px] overflow-x-clip px-4 pb-10 pt-3 sm:px-6">
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mb-4 min-w-0"
        >
          <Greeting />
        </motion.div>

        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mb-4 min-w-0"
        >
          <IntentionStrip />
        </motion.div>

        <div
          className="hover-expand-grid grid auto-rows-fr gap-4 lg:grid-cols-3"
          style={{ perspective: 1600 }}
        >
          <motion.div
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="h-full min-w-0"
          >
            <TaskPlanner />
          </motion.div>
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="h-full min-w-0"
          >
            <CommitsOfTheDay />
          </motion.div>
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="h-full min-w-0"
          >
            <FocusAndMood />
          </motion.div>
        </div>

        <motion.div
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-4 min-w-0"
        >
          <LearningStrip onEndDay={() => setEodOpen(true)} />
        </motion.div>
      </main>

      <EndOfDayModal open={eodOpen} onClose={() => setEodOpen(false)} />
    </div>
  );
}
