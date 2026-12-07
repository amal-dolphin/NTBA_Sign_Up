import { Mail, Phone, MapPin } from "lucide-react";
import { Reveal, SectionTitle, Eyebrow } from "./Reveal";

const CONTACT = [
  { icon: Mail, label: "Email", value: "sales@dolphin-digital.com", href: "mailto:sales@dolphin-digital.com" },
  { icon: Phone, label: "Phone", value: "+1-469-382-4475", href: "tel:+14693824475" },
  { icon: MapPin, label: "Headquarters", value: "2520 Marsh Ln, Carrollton, TX, USA" },
];

const ContactItem = ({ icon: Icon, label, value, href }) => {
  const Tag = href ? "a" : "div";
  return (
    <Tag href={href} className="group flex items-center gap-4" data-testid={`contact-${label.toLowerCase()}`}>
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 transition-colors group-hover:border-cyan-300/50">
        <Icon size={20} className="text-cyan-300" />
      </span>
      <span><span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">{label}</span>
        <span className="block font-medium text-white">{value}</span></span>
    </Tag>
  );
};

export const SignupSection = () => (
  <section id="signup" className="relative px-5 sm:px-8 py-24 sm:py-32" data-testid="signup-section">
    <Reveal className="mx-auto max-w-7xl">
      <div className="glass relative overflow-hidden rounded-[36px] p-6 sm:p-12 lg:p-14">
        <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-600/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 right-0 h-[28rem] w-[28rem] rounded-full bg-pink-600/20 blur-3xl" />
        <div className="relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <Eyebrow testId="signup-eyebrow">Limited NTBA Offer</Eyebrow>
            <SectionTitle testId="signup-title" line1="Claim Your Complimentary" line2="Screen Today!" />
            <p className="mt-6 text-lg text-slate-300">Be part of the C-Store Network and earn at no additional cost.</p>
          </div>
          <div className="space-y-6">
            {CONTACT.map((c) => <ContactItem key={c.label} {...c} />)}
          </div>
        </div>
      </div>
    </Reveal>
  </section>
);
