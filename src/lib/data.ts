import type { Commit, Distraction, LearningEntry, PomodoroSession, Task } from "./types";

// Initial app data populated with realistic mock data for the showcase build.

export const todayCommits: Commit[] = [
  {
    id: "c1",
    sha: "8f3b2a1",
    time: "10:14",
    message: "feat: implement breathing pomodoro timer ring",
    repo: "devmind-ui",
  },
  // {
  //   id: "c2",
  //   sha: "3e9d8f7",
  //   time: "11:45",
  //   message: "refactor: simplify glassmorphism style rules",
  //   repo: "devmind-ui",
  // },
  {
    id: "c3",
    sha: "a1b2c3d",
    time: "14:22",
    message: "fix: transition glitch on theme toggle",
    repo: "devmind-ui",
  },
  // {
  //   id: "c4",
  //   sha: "f4e5d6c",
  //   time: "16:05",
  //   message: "docs: add layout explanation in SPEC.md",
  //   repo: "devmind-ui",
  // },
];

export const initialTasks: Task[] = [
  // {
  //   id: "t1",
  //   text: "Review GitHub issues and plan tasks for the week",
  //   done: true,
  //   block: "morning",
  //   tag: "planning",
  // },
  {
    id: "t2",
    text: "Refactor dynamic glass panel layout components",
    done: true,
    block: "morning",
    tag: "code",
  },
  {
    id: "t3",
    text: "Optimize backdrop-blur performance on low-end screens",
    done: false,
    block: "afternoon",
    tag: "performance",
  },
  // {
  //   id: "t4",
  //   text: "Draft documentation for theme state providers",
  //   done: false,
  //   block: "afternoon",
  //   tag: "docs",
  // },
  {
    id: "t5",
    text: "Read up on framer-motion layout transitions",
    done: true,
    block: "evening",
    tag: "learn",
  },
  {
    id: "t6",
    text: "Review and save today's learning log entry",
    done: false,
    block: "evening",
    tag: "reflection",
  },
];

export const pastLearnings: LearningEntry[] = [
  {
    id: "l1",
    date: "2026-06-12",
    content:
      "Framer Motion's layout animations require layoutId to smoothly transition matching elements across different mounts.",
    tags: ["animation", "react"],
  },
  {
    id: "l2",
    date: "2026-06-11",
    content:
      "Learned that the Oklab color space offers a much more uniform perception of lightness and chroma compared to HSL.",
    tags: ["css", "design"],
  },
  {
    id: "l3",
    date: "2026-06-11",
    content:
      "Safari requires specific CSS overrides for backdrop-blur to work on nested flex elements without clipping.",
    tags: ["css", "safari"],
  },
  {
    id: "l4",
    date: "2026-06-10",
    content:
      "TanStack Router loaders run in parallel; use defer if you want to stream slow promises without blocking transition.",
    tags: ["router", "performance"],
  },
  {
    id: "l5",
    date: "2026-06-09",
    content:
      "The SVG stroke-dashoffset circle trick allows creating beautiful SVG progress bars that animate with CSS transitions.",
    tags: ["svg", "animation"],
  },
];

export const todayDistractions: Distraction[] = [
  {
    id: "d1",
    time: "11:15",
    source: "Twitter / X",
    note: "Checking tech announcements.",
  },
  {
    id: "d2",
    time: "14:35",
    source: "Slack",
    note: "Unplanned design discussion.",
  },
];

export const initialSessions: PomodoroSession[] = [
  {
    id: "s1",
    start: "09:30",
    minutes: 25,
    label: "Framer Motion layout transition setup",
    tag: "code",
  },
  // {
  //   id: "s2",
  //   start: "10:15",
  //   minutes: 25,
  //   label: "CSS Oklab color palette implementation",
  //   tag: "design",
  // },
  // {
  //   id: "s3",
  //   start: "13:30",
  //   minutes: 45,
  //   label: "Debugging backdrop-blur glitch in safari",
  //   tag: "debug",
  // },
];

export const pomodoroGoal = 6;
export const currentStreak = 18;
export const last30Days: boolean[] = [
  true,
  true,
  true,
  false,
  true,
  true,
  true,
  true,
  true,
  false,
  true,
  true,
  true,
  true,
  true,
  false,
  true,
  true,
  true,
  true,
  true,
  true,
  true,
  true,
  true,
  true,
  true,
  true,
  true,
  true,
];

// Chart axis labels
export const weekLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const monthLabels = Array.from({ length: 30 }, (_, i) => `${i + 1}`);
export const yearLabels = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const moodOptions = [
  { value: 1, emoji: "😫", label: "Rough" },
  { value: 2, emoji: "😕", label: "Low" },
  { value: 3, emoji: "😐", label: "Steady" },
  { value: 4, emoji: "🙂", label: "Good" },
  { value: 5, emoji: "😀", label: "Great" },
];

// Mock historical metrics data
export const weeklyCommitData = [
  { day: "Mon", count: 8 },
  { day: "Tue", count: 5 },
  { day: "Wed", count: 12 },
  { day: "Thu", count: 7 },
  { day: "Fri", count: 9 },
  { day: "Sat", count: 2 },
  { day: "Sun", count: 4 },
];

export const monthlyCommitData = Array.from({ length: 30 }, (_, i) => ({
  day: `${i + 1}`,
  count: Math.floor(Math.sin(i * 0.5) * 4) + 6 + (i % 5 === 0 ? 5 : 0),
}));

export const yearlyCommitData = [
  { day: "Jan", count: 120 },
  { day: "Feb", count: 154 },
  { day: "Mar", count: 182 },
  { day: "Apr", count: 98 },
  { day: "May", count: 145 },
  { day: "Jun", count: 175 },
  { day: "Jul", count: 80 },
  { day: "Aug", count: 95 },
  { day: "Sep", count: 210 },
  { day: "Oct", count: 185 },
  { day: "Nov", count: 140 },
  { day: "Dec", count: 115 },
];

export const weeklyFocusData = [
  { day: "Mon", minutes: 120 },
  { day: "Tue", minutes: 90 },
  { day: "Wed", minutes: 180 },
  { day: "Thu", minutes: 150 },
  { day: "Fri", minutes: 135 },
  { day: "Sat", minutes: 50 },
  { day: "Sun", minutes: 75 },
];

export const monthlyFocusData = Array.from({ length: 30 }, (_, i) => ({
  day: `${i + 1}`,
  minutes: Math.max(0, Math.floor(Math.cos(i * 0.7) * 60) + 110 + (i % 7 === 0 ? -40 : 20)),
}));

export const yearlyFocusData = [
  { day: "Jan", minutes: 2800 },
  { day: "Feb", minutes: 3100 },
  { day: "Mar", minutes: 3400 },
  { day: "Apr", minutes: 2400 },
  { day: "May", minutes: 3200 },
  { day: "Jun", minutes: 3500 },
  { day: "Jul", minutes: 2000 },
  { day: "Aug", minutes: 2100 },
  { day: "Sep", minutes: 3800 },
  { day: "Oct", minutes: 3700 },
  { day: "Nov", minutes: 3000 },
  { day: "Dec", minutes: 2600 },
];

export const weeklyMoodData = [
  { day: "Mon", mood: 4 },
  { day: "Tue", mood: 3 },
  { day: "Wed", mood: 5 },
  { day: "Thu", mood: 4 },
  { day: "Fri", mood: 4 },
  { day: "Sat", mood: 5 },
  { day: "Sun", mood: 3 },
];

export const monthlyMoodData = Array.from({ length: 30 }, (_, i) => ({
  day: `${i + 1}`,
  mood: Math.floor(Math.sin(i * 0.4) * 1.2) + 3.8 + (i % 6 === 0 ? -1 : 0),
}));

export const yearlyMoodData = [
  { day: "Jan", mood: 3.9 },
  { day: "Feb", mood: 4.1 },
  { day: "Mar", mood: 4.2 },
  { day: "Apr", mood: 3.7 },
  { day: "May", mood: 4.0 },
  { day: "Jun", mood: 4.3 },
  { day: "Jul", mood: 3.8 },
  { day: "Aug", mood: 3.9 },
  { day: "Sep", mood: 4.4 },
  { day: "Oct", mood: 4.2 },
  { day: "Nov", mood: 4.1 },
  { day: "Dec", mood: 3.9 },
];
