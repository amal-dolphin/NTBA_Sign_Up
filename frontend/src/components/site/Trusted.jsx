import { Reveal, SectionTitle } from "./Reveal";
import { PARTNER_LOGOS } from "./links";

const Row = ({ logos, reverse }) => (
  <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
    <div className={`marquee-track fast ${reverse ? "reverse" : ""}`}>
      {[...logos, ...logos].map((src, i) => (
        <div key={i} className="mx-3 grid h-24 w-56 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/90 px-4 transition-[background-color,transform] duration-300 hover:-translate-y-1 hover:bg-white">

          <img src={src} alt="Venue partner logo" className="max-h-16 w-auto object-contain" loading="lazy" />
        </div>
      ))}
    </div>
  </div>
);

export const Trusted = () => (
  <section className="py-20 sm:py-24" data-testid="trusted-section">
    <Reveal className="mx-auto max-w-7xl px-5 sm:px-8 text-center">
      <SectionTitle testId="trusted-title" line1="Trusted by Venue Partners" line2="Nationwide." />
    </Reveal>
    <div className="mt-14 space-y-5" data-testid="trusted-logos">
      <Row logos={PARTNER_LOGOS.slice(0, 10)} />
      <Row logos={PARTNER_LOGOS.slice(10)} reverse />
    </div>
  </section>
);
