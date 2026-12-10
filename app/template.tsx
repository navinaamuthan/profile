"use client";

import { motion } from "motion/react";

/** Pages settle in with a fade. Opacity only: a transform here would break pinned scroll scenes. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}
