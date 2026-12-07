import { Facebook, Instagram, Linkedin } from "lucide-react";
import { LOGO, SITE } from "./links";

const COLS = [
  { title: "Company", links: [["Contact Us", `${SITE}/contact-us/`], ["Principal Agents", `${SITE}/pa/`], ["Locations", `${SITE}/#locations`]] },
  { title: "Platform", links: [["Billboard Exchange", "https://www.billboardexchange.ai/"], ["Manage Account", "https://manage.dolphin-digital.com/"], ["Signage", `${SITE}/signage/`]] },
  { title: "Resources", links: [["Blogs", `${SITE}/blogs/`]] },
];
const SOCIAL = [
  [Facebook, "https://www.facebook.com/dolphinDigitalUSA", "facebook"],
  [Instagram, "https://www.instagram.com/dolphindigitalusa/", "instagram"],
  [Linkedin, "https://www.linkedin.com/company/dolphindigital/", "linkedin"],
];

export const Footer = () => (
  <footer className="relative z-10 border-t border-white/10 px-5 sm:px-8 pt-20 pb-10" data-testid="site-footer">
    <div className="mx-auto max-w-7xl">
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <img src={LOGO} alt="Dolphin Retail Media" className="h-12 w-auto" />
          <div className="mt-6 flex gap-3">
            {SOCIAL.map(([Icon, href, name]) => (
              <a key={name} href={href} target="_blank" rel="noreferrer" data-testid={`footer-social-${name}`} aria-label={name}
                className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 transition-[background-color,border-color,transform] duration-300 hover:-translate-y-1 hover:border-pink-400/50 hover:bg-white/5">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
        {COLS.map((c) => (
          <div key={c.title}>
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">{c.title}</div>
            <ul className="mt-5 space-y-3">
              {c.links.map(([l, h]) => (
                <li key={l}><a href={h} className="text-slate-300 transition-colors hover:text-white" data-testid={`footer-link-${l.toLowerCase().replace(/\s+/g, "-")}`}>{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-slate-400 sm:flex-row">
        <span>© 2026 Dolphin Digital. All rights reserved.</span>
        <div className="flex gap-6">
          <a href={`${SITE}/terms/`} className="hover:text-white">Terms of Service</a>
          <a href={`${SITE}/privacy/`} className="hover:text-white">Privacy Policy</a>
        </div>
      </div>
    </div>
  </footer>
);
