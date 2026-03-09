"use client";

import { motion } from "framer-motion";

function floaty(duration: number, delay = 0) {
  return {
    animate: {
      y: [0, -10, 0, 8, 0] as number[],
      x: [0, 6, 0, -6, 0] as number[],
    },
    transition: {
      duration,
      repeat: Infinity,
      ease: "easeInOut" as const,
      delay,
    },
  };
}

export function FloatingOrnaments() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {/* Microservice nodes */}
      <motion.div
        className="absolute left-[10%] top-[26%] h-10 w-10 rounded-2xl border border-[color:var(--color-border)] bg-white/40 backdrop-blur shadow-[0_18px_60px_-36px_var(--shadow)]"
        {...floaty(9.5)}
      />
      <motion.div
        className="absolute left-[20%] top-[56%] h-8 w-8 rounded-2xl border border-[color:var(--color-border)] bg-white/45 backdrop-blur shadow-[0_18px_60px_-36px_var(--shadow)]"
        {...floaty(11.2, 0.6)}
      />
      <motion.div
        className="absolute right-[18%] top-[28%] h-12 w-12 rounded-2xl border border-[color:var(--color-border)] bg-white/40 backdrop-blur shadow-[0_18px_60px_-36px_var(--shadow)]"
        {...floaty(10.4, 0.3)}
      />
      <motion.div
        className="absolute right-[8%] top-[62%] h-9 w-9 rounded-2xl border border-[color:var(--color-border)] bg-white/45 backdrop-blur shadow-[0_18px_60px_-36px_var(--shadow)]"
        {...floaty(12.6, 1.0)}
      />

      {/* Data-flow particles */}
      <motion.div
        className="absolute left-[-10%] top-[38%] h-2 w-2 rounded-full bg-[color:var(--color-accent-4)] shadow-[0_0_18px_rgba(95,156,255,0.35)]"
        animate={{ x: ["0%", "120%"], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 7.8, ease: "linear", repeat: Infinity }}
      />
      <motion.div
        className="absolute left-[-10%] top-[48%] h-2 w-2 rounded-full bg-[color:var(--color-accent)] shadow-[0_0_18px_rgba(124,58,237,0.30)]"
        animate={{ x: ["0%", "120%"], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 9.2, ease: "linear", repeat: Infinity, delay: 0.8 }}
      />
      <motion.div
        className="absolute left-[-10%] top-[58%] h-2 w-2 rounded-full bg-[color:var(--color-accent-3)] shadow-[0_0_18px_rgba(236,72,153,0.28)]"
        animate={{ x: ["0%", "120%"], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 10.5, ease: "linear", repeat: Infinity, delay: 1.6 }}
      />
      <motion.div
        className="absolute left-[-10%] top-[68%] h-2 w-2 rounded-full bg-[color:var(--color-accent-2)] shadow-[0_0_18px_rgba(6,182,212,0.30)]"
        animate={{ x: ["0%", "120%"], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 12.2, ease: "linear", repeat: Infinity, delay: 2.2 }}
      />
    </div>
  );
}

