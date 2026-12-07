import { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";
import { LOGO, NAV_LINKS, SITE } from "./links";

export const Nav = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500 border-b ${scrolled ? "bg-[#04050d]/75 backdrop-blur-xl border-white/5" : "border-transparent"}`}
      data-testid="site-nav"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 py-4">
        <a href={`${SITE}/`} data-testid="nav-logo-link"><img src={LOGO} alt="Dolphin Retail Media" className="h-10 sm:h-12 w-auto" /></a>
        <nav className="hidden lg:flex items-center gap-9">
          {NAV_LINKS.map((l) => (
            <a key={l.label} href={l.href} data-testid={`nav-link-${l.label.toLowerCase().replace(/[^a-z]+/g, "-")}`}
              className="group relative text-[15px] font-medium text-white/80 transition-colors hover:text-white">
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-cyan-300 to-pink-500 transition-transform duration-500 group-hover:scale-x-100" />
            </a>
          ))}
          <a href={`${SITE}/ads/`} data-testid="nav-advertise-now-btn" className="btn-grad rounded-xl px-6 py-3 text-[15px] font-semibold">Advertise Now</a>
        </nav>
        <button className="lg:hidden p-2 rounded-lg border border-white/10" onClick={() => setOpen(!open)} data-testid="nav-mobile-toggle" aria-label="Menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden bg-[#04050d]/95 backdrop-blur-xl border-t border-white/5" data-testid="nav-mobile-menu">
            <div className="flex flex-col gap-1 px-5 py-5">
              {NAV_LINKS.map((l) => (
                <a key={l.label} href={l.href} className="font-display text-2xl font-bold py-2 text-white/90">{l.label}</a>
              ))}
              <a href={`${SITE}/ads/`} className="btn-grad mt-3 rounded-xl px-6 py-3 text-center font-semibold">Advertise Now</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
