import { motion } from "framer-motion";
import { Monitor, Tv } from "lucide-react";
import { Reveal, SectionTitle, Eyebrow } from "./Reveal";

const SCREENS = [
  { icon: Monitor, img: "/assets/counter-brisk.jpg", pos: "50% 32%", tag: "Screen 01", title: "Counter display", text: "At checkout, where every customer pays. Drives NTBA specials and impulse buys." },
  { icon: Tv, img: "/assets/bigscreen-coke.jpg", pos: "45% 50%", tag: "Screen 02", title: "Big screen, ceiling or wall mount", text: "Seen from the door and the aisles. Puts your deals and brand offers in front of every shopper." },
];

const ScreenCard = ({ icon: Icon, img, pos, tag, title, text, i }) => (
  <Reveal delay={i * 0.15} className="h-full">
    <motion.article whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="glass group flex h-full flex-col overflow-hidden rounded-[28px]" data-testid={`screen-card-${i}`}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={img} alt={title} style={{ objectPosition: pos || "50% 50%" }} className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060818] via-[#060818]/10 to-transparent" />
        <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/50 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] backdrop-blur">{tag}</span>
      </div>
      <div className="flex flex-1 flex-col p-7 sm:p-9">
        <span className="btn-grad grid h-12 w-12 place-items-center rounded-xl"><Icon size={22} /></span>
        <h3 className="font-display mt-6 text-3xl font-bold">{title}</h3>
        <p className="mt-3 text-base sm:text-lg text-slate-300">{text}</p>
      </div>
    </motion.article>
  </Reveal>
);

export const ScreensSection = () => (
  <section className="px-5 sm:px-8 py-24 sm:py-32" data-testid="screens-section">
    <div className="mx-auto max-w-7xl">
      <Reveal>
        <Eyebrow testId="screens-eyebrow">For Every NTBA Member</Eyebrow>
        <SectionTitle testId="screens-title" line1="Your store gets" line2="two screens." />
        <p className="mt-6 max-w-2xl text-lg sm:text-xl text-slate-300" data-testid="screens-intro">
          Every NTBA member store gets digital screens that sell more of what you stock and pay you a higher share of the ad revenue.
        </p>
      </Reveal>
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {SCREENS.map((s, i) => <ScreenCard key={s.title} {...s} i={i} />)}
      </div>
    </div>
  </section>
);
