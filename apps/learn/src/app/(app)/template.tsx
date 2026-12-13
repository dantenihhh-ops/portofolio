"use client";

import { motion } from "framer-motion";
import { EASE } from "@/lib/utils";

/** template.tsx di-mount ulang setiap navigasi -> transisi halaman tanpa hard cut. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.4, ease: EASE }}>
      {children}
    </motion.div>
  );
}
