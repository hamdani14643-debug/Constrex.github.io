"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/* Route-level transition: a shallow 3D push with a blur settle.
   Remounts on every navigation, so each page enters the same way. */

export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22, scale: 0.985, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformOrigin: "50% 12%" }}
      className="will-change-transform"
    >
      {children}
    </motion.div>
  );
}
