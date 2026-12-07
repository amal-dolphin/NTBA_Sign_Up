import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HERO_IMG, SITE } from "./links";

const ease = [0.16, 1, 0.3, 1];

const Line = ({ children, delay, className = "" }) => (
  <span className="block overflow-hidden pb-[0.08em]">
    <motion.span className={`block ${className}`} initial={{ y: "110%", rotate: 3 }} animate={{ y: "0%", rotate: 0 }}
      transition={{ duration: 1.1, delay, ease }}>
      {children}
    </motion.span>
  </span>
);

const HeroVisual = () => {
  const ref = useRef(null);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 18 });
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { mx.set(0); my.set(0); };

  return (
    <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={reset} className="relative mx-auto w-full max-w-[500px] [perspective:1400px]"
      initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.5, delay: 0.5, ease }} data-testid="hero-visual">
      <div className="absolute -inset-10 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(47,107,255,.55),transparent_60%),radial-gradient(circle_at_75%_75%,rgba(226,60,168,.5),transparent_60%)] blur-3xl" />
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="relative">
        <motion.div initial={{ clipPath: "inset(20% 20% 20% 20% round 32px)" }} animate={{ clipPath: "inset(0% 0% 0% 0% round 32px)" }}
          transition={{ duration: 1.6, delay: 0.5, ease }}
          className="relative overflow-hidden rounded-[32px] ring-1 ring-white/15 shadow-[0_40px_120px_-30px_rgba(226,60,168,.6)]">
          <img src={HERO_IMG} alt="Dolphin digital screens inside convenience stores" className="aspect-square w-full object-cover" data-testid="hero-image" />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#04050d]/40 via-transparent to-white/10" />
        </motion.div>
        <div style={{ transform: "translateZ(70px)" }} className="glass absolute -left-4 sm:-left-10 bottom-8 rounded-2xl px-5 py-4" data-testid="hero-value-badge">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">Free for members</div>
          <div className="font-display text-3xl font-extrabold">$1,000<span className="text-white/60 text-base font-medium"> value</span></div>
        </div>
        <div style={{ transform: "translateZ(90px)" }} className="absolute -right-3 -top-6 sm:-right-8 h-24 w-24 sm:h-28 sm:w-28">
          <svg viewBox="0 0 100 100" className="spin-slow h-full w-full">
            <defs><path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
            <text fill="#fff" fontSize="10.5" fontFamily="JetBrains Mono" letterSpacing="2.4"><textPath href="#circ">2 SCREENS • ZERO COST • NTBA •</textPath></text>
          </svg>
          <div className="absolute inset-[30%]"><div className="btn-grad grid h-full w-full place-items-center rounded-full font-display font-extrabold">x2</div></div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const Hero = () => {
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 600], [0, -80]);
  return (
    <section className="relative pt-32 sm:pt-40 pb-20 lg:pb-28" data-testid="hero-section">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr]">
        <motion.div style={{ y: yText }}>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 1 }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-white/80">
            <span className="h-2 w-2 rounded-full bg-pink-500 animate-pulse" /> NTBA Member Offer
          </motion.div>
          <h1 className="font-display font-extrabold text-[2.4rem] sm:text-6xl lg:text-[4.4rem] leading-[1.02]" data-testid="hero-title">
            <Line delay={0.25}>Welcome</Line>
            <Line delay={0.4} className="text-gradient whitespace-nowrap">NTBA Members</Line>
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 1, ease }}
            className="mt-8 max-w-xl text-lg sm:text-xl leading-relaxed text-slate-300" data-testid="hero-subtitle">
            Sign up today to receive two Dolphin screens worth <span className="text-white font-semibold">$1000</span> in your store for free
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 1, ease }} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={`${SITE}/contact-us/#form`} data-testid="hero-connect-btn"
              className="btn-grad group inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 text-base font-semibold">
              Connect With Us
              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" size={18} />
            </a>
            <a href={`${SITE}/#network`} data-testid="hero-explore-btn"
              className="btn-ghost inline-flex items-center justify-center rounded-xl px-7 py-4 text-base font-semibold">
              Explore Our Network
            </a>
          </motion.div>
        </motion.div>
        <HeroVisual />
      </div>
    </section>
  );
};
