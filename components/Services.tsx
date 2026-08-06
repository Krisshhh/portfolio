import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { services } from "@/lib/content";

function StackIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 text-amber" fill="none" aria-hidden="true">
      <path d="M12 3l8 4.5-8 4.5-8-4.5L12 3z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M4 12l8 4.5 8-4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 16.5l8 4.5 8-4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function NodesIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 text-amber" fill="none" aria-hidden="true">
      <path d="M6 7l6 4 6-4M6 17l6-4 6 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="6" cy="7" r="1.6" fill="currentColor" />
      <circle cx="18" cy="7" r="1.6" fill="currentColor" />
      <circle cx="12" cy="11" r="1.6" fill="currentColor" />
      <circle cx="6" cy="17" r="1.6" fill="currentColor" />
      <circle cx="18" cy="17" r="1.6" fill="currentColor" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 text-amber" fill="none" aria-hidden="true">
      <path
        d="M12 3.5l7 2.6v5.4c0 4.4-2.9 7.6-7 9-4.1-1.4-7-4.6-7-9V6.1l7-2.6z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M9 12l2.2 2.2L15.5 9.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CloudUploadIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 text-amber" fill="none" aria-hidden="true">
      <path
        d="M7.5 17a4 4 0 0 1-.5-7.97A5 5 0 0 1 16.6 7.1 3.5 3.5 0 0 1 16 14H7.5z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M12 12v6M9.5 15.5L12 13l2.5 2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const ICONS = [StackIcon, NodesIcon, ShieldIcon, CloudUploadIcon];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-28 sm:py-36">
      <div className="shell">
        <SectionHeader eyebrow="Services" index="/ 02" title="A few ways I can help." />

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {services.map((s, i) => {
            const Icon = ICONS[i] ?? StackIcon;
            return (
              <Reveal key={s.title} delay={i * 0.06} className="h-full">
                <div className="h-full rounded-lg border border-line bg-ink-800 p-6 sm:p-7">
                  <div className="flex items-center gap-4">
                    <Icon />
                    <span className="font-mono text-xs text-bone-faint">{s.index}</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold tracking-tightest text-bone sm:text-2xl">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-bone-dim sm:text-base">
                    {s.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
