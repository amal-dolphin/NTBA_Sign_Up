import { motion } from "framer-motion";
import { Reveal, Eyebrow } from "./Reveal";

const BARS = [62, 78, 55, 92, 70];
const TopSellers = () => (
  <div className="mt-8 space-y-3" aria-hidden>
    {["#1", "#2", "#3", "#4", "#5"].map((r, i) => (
      <div key={r} className="flex items-center gap-3">
        <span className="w-6 font-mono text-xs text-slate-400">{r}</span>
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/5">
          <motion.div className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-blue-500 to-pink-500"
            initial={{ width: "8%" }} whileInView={{ width: `${BARS[i]}%` }} viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1.4, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }} />
        </div>
        <span className="rounded-md bg-pink-500/15 px-2 py-0.5 font-mono text-[11px] text-pink-300">AD LIVE</span>
      </div>
    ))}
  </div>
);

const PriceCurve = () => (
  <svg viewBox="0 0 300 120" className="mt-8 w-full" aria-hidden>
    <defs><linearGradient id="pc" x1="0" x2="1"><stop stopColor="#5ad1ff" /><stop offset="1" stopColor="#e23ca8" /></linearGradient></defs>
    {[30, 60, 90].map((y) => <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="rgba(255,255,255,.07)" />)}
    <motion.path d="M0,20 C60,25 100,40 150,60 S240,100 300,108" fill="none" stroke="url(#pc)" strokeWidth="3"
      initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 1.8, ease: "easeInOut" }} />
    <motion.circle cx="150" cy="60" r="6" fill="#fff" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 1.4 }} />
    <text x="160" y="50" fill="#cbd5e1" fontSize="11" fontFamily="JetBrains Mono">current price</text>
  </svg>
);

const FEATURES = [
  { n: "1", title: "Top 5 sellers, auto-advertised", text: "Every week the platform finds your 5 best-selling products, then creates and publishes ads for them on your screens.", viz: <TopSellers /> },
  { n: "2", title: "Price sensitivity dashboard", text: "See how raising or lowering an item’s price would potentially change its sales before you make the change, based on analytics from all similar stores.", viz: <PriceCurve /> },
];

export const Platform = () => (
  <section className="px-5 sm:px-8 py-24 sm:py-32" data-testid="platform-section">
    <div className="mx-auto max-w-7xl">
      <Reveal>
        <Eyebrow testId="platform-eyebrow">Also included for every member</Eyebrow>
        <h2 className="font-display mt-5 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.05]" data-testid="platform-title">
          NTBA Dolphin <span className="text-gradient">Retail Intelligence</span> Platform
        </h2>
      </Reveal>
      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {FEATURES.map((f, i) => (
          <Reveal key={f.n} delay={i * 0.15} className="h-full">
            <div className="glass flex h-full flex-col rounded-[28px] p-8 sm:p-10" data-testid={`platform-feature-${f.n}`}>
              <span className="font-display text-6xl font-extrabold text-gradient">0{f.n}</span>
              <h3 className="font-display mt-6 text-3xl font-bold">{f.title}</h3>
              <p className="mt-3 text-base sm:text-lg text-slate-300">{f.text}</p>
              <div className="mt-auto">{f.viz}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
