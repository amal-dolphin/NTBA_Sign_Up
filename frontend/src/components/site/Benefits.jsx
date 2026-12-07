import { motion } from "framer-motion";
import { TrendingUp, DollarSign, Wrench } from "lucide-react";
import { Reveal } from "./Reveal";

const BENEFITS = [
  { icon: TrendingUp, title: "More sales", text: "NTBA promotions and your own specials on screen all day" },
  { icon: DollarSign, title: "Higher ad revenue share", text: "Earn from non-competing brand ads" },
  { icon: Wrench, title: "No work for you", text: "Dolphin installs and runs the screens" },
];

export const Benefits = () => (
  <section className="px-5 sm:px-8 pb-24 sm:pb-32" data-testid="benefits-section">
    <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
      {BENEFITS.map(({ icon: Icon, title, text }, i) => (
        <Reveal key={title} delay={i * 0.12} className="h-full">
          <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition-colors duration-500 hover:border-pink-400/40" data-testid={`benefit-${i}`}>
            <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br from-blue-600/30 to-pink-600/30 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="flex items-center justify-between">
              <Icon size={28} className="text-cyan-300" />
              <span className="font-mono text-sm text-slate-400">0{i + 1}</span>
            </div>
            <h3 className="font-display mt-10 text-3xl font-bold">{title}</h3>
            <p className="mt-3 text-base sm:text-lg text-slate-300">{text}</p>
          </motion.div>
        </Reveal>
      ))}
    </div>
  </section>
);
