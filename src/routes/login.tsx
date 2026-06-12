import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Github, ArrowLeft } from "lucide-react";
import { GlassPanel } from "@/components/devmind/GlassPanel";
import { SunMark } from "@/components/devmind/SunMark";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in - DevMind" },
      { name: "description", content: "Sign in to DevMind with GitHub." },
    ],
  }),
  component: Login,
});

function Login() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md"
      >
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-1.5 text-[12.5px] text-muted hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          back
        </Link>
        <GlassPanel className="p-8 sm:p-10" tilt={false}>
          <div className="flex items-center gap-3">
            <SunMark size={36} />
            <span className="text-[22px] font-semibold tracking-tight text-ink">
              Dev<span className="font-display italic font-medium">Mind</span>
            </span>
          </div>
          <h1 className="mt-6 font-display text-[36px] font-medium leading-tight tracking-tight text-ink">
            Welcome <span className="italic text-green">back.</span>
          </h1>
          <p className="mt-3 text-[14px] leading-relaxed text-ink-soft">
            Sign in with GitHub to read your real commits, save your tasks, and watch the streak
            grow.
          </p>
          <a
            href="#"
            className="group relative mt-8 flex items-center justify-center gap-3 overflow-hidden rounded-full bg-ink px-6 py-3.5 text-[14px] font-medium text-paper"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-green to-green-2 transition-transform duration-500 ease-out group-hover:translate-x-0" />
            <Github className="relative h-4 w-4" />
            <span className="relative">Continue with GitHub</span>
          </a>
          <p className="mt-5 text-center font-mono text-[10.5px] text-muted">
            we ask for <span className="text-terra">read:user</span> ·{" "}
            <span className="text-terra">user:email</span> ·{" "}
            <span className="text-terra">repo</span>
          </p>
          <div className="mt-6 border-t border-[var(--glass-stroke-soft)] pt-4 text-center">
            <Link to="/dashboard" className="text-[12.5px] text-muted hover:text-green">
              or just look around →
            </Link>
          </div>
        </GlassPanel>
      </motion.div>
    </div>
  );
}
