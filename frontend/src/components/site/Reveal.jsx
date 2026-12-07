import { motion } from "framer-motion";

export const Reveal = ({ children, delay = 0, y = 36, className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

export const Eyebrow = ({ children, testId }) => (
  <div data-testid={testId} className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-cyan-300">
    <span className="h-px w-8 bg-gradient-to-r from-cyan-300 to-pink-500" />
    {children}
  </div>
);

export const SectionTitle = ({ line1, line2, testId }) => (
  <h2 data-testid={testId} className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.05] mt-5">
    {line1}<br /><span className="text-gradient">{line2}</span>
  </h2>
);
