export type Commit = {
  id: string;
  sha: string;
  time: string;
  message: string;
  repo: string;
};

export type Task = {
  id: string;
  text: string;
  done: boolean;
  block: "morning" | "afternoon" | "evening";
  tag?: string;
};

export type LearningEntry = {
  id: string;
  date: string;
  content: string;
  tags: string[];
};

export type Distraction = {
  id: string;
  time: string;
  source: string;
  note?: string;
};

export type PomodoroSession = {
  id: string;
  start: string;
  minutes: number;
  label: string;
  tag?: string;
};
