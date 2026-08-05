import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { achievements } from "@/lib/content";

function TrophyIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 text-amber" fill="none" aria-hidden="true">
      <path d="M7 4h10v4a5 5 0 0 1-10 0V4z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M7 5H4a3 3 0 0 0 3 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M17 5h3a3 3 0 0 1-3 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path
        d="M12 13v3M9.5 20c0-2 1-3 2.5-3s2.5 1 2.5 3M9 20h6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RatingIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 text-amber" fill="none" aria-hidden="true">
      <path
        d="M4 20v-6M10 20v-10M16 20v-14M4 14l6-4 6-4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="6" r="1.4" fill="currentColor" />
    </svg>
  );
}

function CloudIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 text-amber" fill="none" aria-hidden="true">
      <path
        d="M7.5 18a4 4 0 0 1-.5-7.97A5 5 0 0 1 16.6 8.1 3.5 3.5 0 0 1 16 15H7.5z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const ICONS = [TrophyIcon, RatingIcon, CloudIcon];

export default function Achievements() {
  return (
    <section id="achievements" className="scroll-mt-24 py-28 sm:py-36">
      <div className="shell">
        <SectionHeader eyebrow="Achievements" index="/ 04" title="A few markers along the way." />

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {achievements.map((a, i) => {
            const Icon = ICONS[i] ?? TrophyIcon;
            return (
              <Reveal key={a.label} delay={i * 0.08} className="h-full">
                <div className="h-full rounded-lg border border-line bg-ink-800 p-6">
                  <Icon />
                  <h3 className="mt-4 font-display text-lg font-semibold tracking-tightest text-bone">
                    {a.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-bone-dim">{a.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
