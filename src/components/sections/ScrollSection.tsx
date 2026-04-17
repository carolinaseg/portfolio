import { motion } from "framer-motion";
import type { ReactNode } from "react";

export default function ScrollSection({ children }: { children: ReactNode }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
      className="min-h-[80vh] flex items-center"
    >
      {children}
    </motion.section>
  );
}