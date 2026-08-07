"use client";

import { motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { services } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1] as const;

// Code brackets: full-stack / software development.
function CodeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8 text-amber" fill="none" aria-hidden="true">
      <polyline points="8 6 3 12 8 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="16 6 21 12 16 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="14" y1="4" x2="10" y2="20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

// Connected nodes: retrieval / AI network, echoing the hero's embedding field.
function NetworkIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8 text-amber" fill="none" aria-hidden="true">
      <circle cx="18" cy="5" r="2.3" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="6" cy="12" r="2.3" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="18" cy="19" r="2.3" stroke="currentColor" strokeWidth="1.6" />
      <line x1="8.1" y1="10.9" x2="15.9" y2="6.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="8.1" y1="13.1" x2="15.9" y2="17.9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

// Padlock: secure backend and access control.
function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8 text-amber" fill="none" aria-hidden="true">
      <rect x="4.5" y="11" width="15" height="10" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 11V7.5a4 4 0 0 1 8 0V11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="16" r="1.4" fill="currentColor" />
    </svg>
  );
}

// Stacked server racks: cloud deployment and infrastructure.
function ServerStackIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8 text-amber" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="16" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="4" y="14" width="16" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="7.5" cy="7" r="0.9" fill="currentColor" />
      <circle cx="7.5" cy="17" r="0.9" fill="currentColor" />
      <line x1="11.5" y1="7" x2="16.5" y2="7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="11.5" y1="17" x2="16.5" y2="17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

const ICONS = [CodeIcon, NetworkIcon, LockIcon, ServerStackIcon];

export default function Services() {
  const reduce = useReducedMotion();

  return (
    <section id="services" className="scroll-mt-24 py-28 sm:py-36">
      <div className="shell">
        <SectionHeader eyebrow="Services" index="/ 02" title="A few ways I can help." />

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {services.map((s, i) => {
            const Icon = ICONS[i] ?? CodeIcon;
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
