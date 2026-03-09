"use client";

import { motion } from "framer-motion";

export function DataFlowBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 mesh-bg opacity-95" />
      <div className="absolute inset-0 grid-overlay opacity-70" />

      <motion.div
        className="absolute inset-0 opacity-80"
        animate={{
          filter: [
            "hue-rotate(0deg) saturate(1)",
            "hue-rotate(18deg) saturate(1.05)",
            "hue-rotate(0deg) saturate(1)",
          ],
        }}
        transition={{ duration: 14, ease: "easeInOut", repeat: Infinity }}
      />

      <div className="absolute inset-0">
        <motion.div
          className="absolute left-[-10%] top-[22%] h-2 w-2 rounded-full bg-[color:var(--color-accent-2)] shadow-[0_0_22px_rgba(6,182,212,0.35)]"
          animate={{ x: ["0%", "120%"], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 7.2, ease: "linear", repeat: Infinity }}
        />
        <motion.div
          className="absolute left-[-10%] top-[38%] h-2 w-2 rounded-full bg-[color:var(--color-accent)] shadow-[0_0_22px_rgba(124,58,237,0.28)]"
          animate={{ x: ["0%", "120%"], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 8.9, ease: "linear", repeat: Infinity, delay: 0.8 }}
        />
        <motion.div
          className="absolute left-[-10%] top-[54%] h-2 w-2 rounded-full bg-[color:var(--color-accent-3)] shadow-[0_0_22px_rgba(236,72,153,0.28)]"
          animate={{ x: ["0%", "120%"], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 10.9, ease: "linear", repeat: Infinity, delay: 1.6 }}
        />

        <motion.div
          className="absolute left-[-10%] top-[70%] h-2 w-2 rounded-full bg-[color:var(--color-accent-4)] shadow-[0_0_22px_rgba(95,156,255,0.28)]"
          animate={{ x: ["0%", "120%"], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 12.2, ease: "linear", repeat: Infinity, delay: 2.1 }}
        />
      </div>
    </div>
  );
}

