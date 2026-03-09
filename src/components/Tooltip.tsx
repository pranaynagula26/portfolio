"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";

export function Tooltip({
  open,
  id,
  children,
}: {
  open: boolean;
  id?: string;
  children: ReactNode;
}) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id={id}
          initial={{ opacity: 0, y: 6, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 6, scale: 0.98 }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 w-[min(340px,calc(100vw-3rem))] -translate-x-1/2 rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--color-surface-2)] p-3 text-xs leading-5 text-[color:var(--color-muted)] shadow-[0_22px_70px_-34px_var(--shadow)] backdrop-blur"
          role="tooltip"
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

