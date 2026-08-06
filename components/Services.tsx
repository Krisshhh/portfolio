"use client";

import { motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { services } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1] as const;

function BrowserIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 text-amber" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M3 9h18" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="6" cy="7" r="0.6" fill="currentColor" />
      <circle cx="8.4" cy="7" r="0.6" fill="currentColor" />
      <path
        d="M9.5 13.2l-2.2 2.2 2.2 2.2M14.5 13.2l2.2 2.2-2.2 2.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RetrievalIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 text-amber" fill="none" aria-hidden="true">
      <path
        d="M6.4 7.2L10.4 10.4M17.6 7.2L13.6 10.4M6.4 16.8L10.4 13.6M17.6 16.8L13.6 13.6"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2.3" fill="currentColor" />
      <circle cx="5" cy="6" r="1.6" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="19" cy="6" r="1.6" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="5" cy="18" r="1.6" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="19" cy="18" r="1.6" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 text-amber" fill="none" aria-hidden="true">
      <path
        d="M12 3l7 3v5.5c0 4.5-3 8-7 9.5-4-1.5-7-5-7-9.5V6l7-3z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M9 12.2l2.1 2.1L15.5 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DeployIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 text-amber" fill="none" aria-hidden="true">
      <path
        d="M7 17a4 4 0 0 1-.6-7.96 5 5 0 0 1 9.7-1.98A3.5 3.5 0 0 1 15.7 14H7z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M12 11v6.5M9.3 15l2.7-2.7 2.7 2.7"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const ICONS = [BrowserIcon, RetrievalIcon, ShieldIcon, DeployIcon];

export default function Services() {
  const reduce = useReducedMotion();

  return (
    <section id="services" className="scroll-mt-24 py-28 sm:py-36">
      <div className="shell">
        <SectionHeader eyebrow="Services" index="/ 02" title="A few ways I can help." />

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {services.map((s, i) => {
            const Icon = ICONS[i] ?? BrowserIcon;
            return (
              <Reveal key={s.title} delay={i * 0.06} className="h-full">
                <motion.div
                  whileHover={reduce ? undefined : { scale: 1.03, y: -4 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="group h-full rounded-lg border border-line bg-ink-800 p-6 transition-[border-color,box-shadow] duration-300 hover:border-amber/50 hover:shadow-[0_20px_45px_-25px_rgba(232,130,60,0.55)] sm:p-7"
                >
                  <div className="flex items-center gap-4">
                    <div className="transition-transform duration-300 group-hover:scale-110">
                      <Icon />
                    </div>
                    <span className="font-mono text-xs text-bone-faint">{s.index}</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold tracking-tightest text-bone transition-colors duration-300 group-hover:text-amber-bright sm:text-2xl">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-bone-dim sm:text-base">{s.description}</p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
