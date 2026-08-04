"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";

// Interactive, self-playing project demos. Each one loops through a short
// scripted timeline like a recorded screen capture of the live product:
//  01 Episteme    (extension side panel: thesis extracted, claims classified)
//  02 Vaultify    (encrypted upload: file secured, OTP verified, stored)
//  03 PoliStore   (AR scan: tag detected, inventory record retrieved)
//  04 ChatSphere  (real-time thread: messages delivered between users)
//
// Timelines only run while the demo is on-screen (useInView) and collapse to a
// representative static frame when the user prefers reduced motion.

const EASE = [0.22, 1, 0.36, 1] as const;

const GRID = {
  backgroundImage:
    "linear-gradient(#22302b 1px, transparent 1px), linear-gradient(90deg, #22302b 1px, transparent 1px)",
  backgroundSize: "28px 28px",
} as const;

// Advance through a set of step durations, looping. `cycle` bumps every loop so
// callers can remount inner content with a key and replay entrance animations.
function useTimeline(durations: number[], active: boolean) {
  const [step, setStep] = useState(0);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!active) return;
    const id = setTimeout(() => {
      setStep((s) => {
        if (s + 1 >= durations.length) {
          setCycle((c) => c + 1);
          return 0;
        }
        return s + 1;
      });
    }, durations[step]);
    return () => clearTimeout(id);
  }, [step, cycle, active, durations]);

  return { step, cycle };
}

// Shared instrument-viewport frame: grid + corner registration marks.
function DemoShell({
  shellRef,
  children,
}: {
  shellRef: Ref<HTMLDivElement>;
  children: ReactNode;
}) {
  return (
    <div
      ref={shellRef}
      className="group relative aspect-[4/3] w-full select-none overflow-hidden rounded-lg border border-line bg-ink-800"
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.35]" style={GRID} />
      <span className="pointer-events-none absolute left-3 top-3 z-30 h-3 w-3 border-l border-t border-amber/40" />
      <span className="pointer-events-none absolute right-3 top-3 z-30 h-3 w-3 border-r border-t border-amber/40" />
      <span className="pointer-events-none absolute bottom-3 left-3 z-30 h-3 w-3 border-b border-l border-amber/40" />
      <span className="pointer-events-none absolute bottom-3 right-3 z-30 h-3 w-3 border-b border-r border-amber/40" />
      {children}
    </div>
  );
}

// Entrance wrapper: rises into place unless reduced motion is on.
function Rise({
  show,
  reduce,
  y = 10,
  delay = 0,
  className,
  children,
}: {
  show: boolean;
  reduce: boolean;
  y?: number;
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  if (!show) return null;
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

// Types out `text` when `play` flips true; shows full text under reduced motion.
function Typewriter({
  text,
  play,
  reduce,
  cps = 42,
  className,
}: {
  text: string;
  play: boolean;
  reduce: boolean;
  cps?: number;
  className?: string;
}) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (reduce) {
      setN(text.length);
      return;
    }
    if (!play) {
      setN(0);
      return;
    }
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setN(i);
      if (i >= text.length) clearInterval(id);
    }, 1000 / cps);
    return () => clearInterval(id);
  }, [play, text, cps, reduce]);

  const done = n >= text.length;
  return (
    <span className={className}>
      {text.slice(0, n)}
      {play && !done && !reduce && (
        <span className="ml-[1px] inline-block h-[0.9em] w-[2px] translate-y-[2px] bg-amber align-middle animate-blink" />
      )}
    </span>
  );
}

function Dots() {
  return (
    <span className="inline-flex items-center gap-[3px]">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="inline-block h-1 w-1 rounded-full bg-amber"
          animate={{ opacity: [0.25, 1, 0.25] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </span>
  );
}

// Shared progress bar: an amber pulse sweeping left to right while active.
function ScanBar({ active }: { active: boolean }) {
  return (
    <div className="relative mt-1.5 h-[3px] w-28 overflow-hidden rounded-full bg-ink-900">
      <motion.div
        className="absolute inset-y-0 w-1/3 rounded-full bg-amber/80"
        animate={active ? { x: ["-45%", "260%"] } : { x: "110%" }}
        transition={active ? { duration: 1.1, repeat: Infinity, ease: "easeInOut" } : undefined}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 01: Episteme, RAG browser extension side panel                      */
/* ------------------------------------------------------------------ */

const EPISTEME_STEPS = [900, 1500, 1700, 2200, 2600];

function RelationRow({
  title,
  tag,
  color,
}: {
  title: string;
  tag: string;
  color: "emerald" | "rose" | "sky";
}) {
  const tagClass =
    color === "emerald"
      ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
      : color === "rose"
      ? "border-rose-400/30 bg-rose-400/10 text-rose-300"
      : "border-sky-400/30 bg-sky-400/10 text-sky-300";
  return (
    <div className="flex items-center justify-between gap-2 rounded-lg border border-line bg-ink-700 px-2.5 py-1.5">
      <span className="truncate text-[10px] text-bone-dim">{title}</span>
      <span
        className={`shrink-0 rounded border px-1.5 py-[1px] font-mono text-[8px] uppercase tracking-[0.1em] ${tagClass}`}
      >
        {tag}
      </span>
    </div>
  );
}

function ExtensionDemo() {
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const active = inView && !reduce;
  const { step, cycle } = useTimeline(EPISTEME_STEPS, active);
  const s = reduce ? EPISTEME_STEPS.length : step;

  return (
    <DemoShell shellRef={ref}>
      <div
        key={reduce ? "static" : cycle}
        className="relative z-10 flex h-full flex-col gap-2 p-4 sm:p-5"
      >
        {/* header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone-dim">
              episteme
            </span>
          </div>
          <span className="rounded border border-line px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-bone-faint">
            Gemini · RAG
          </span>
        </div>

        {/* panel body */}
        <div className="flex flex-1 flex-col justify-end gap-2 overflow-hidden">
          {s === 0 && (
            <div className="flex flex-1 items-center justify-center">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone-faint">
                reading page
                <span className="ml-1 inline-block h-3 w-[2px] translate-y-[2px] bg-amber animate-blink" />
              </span>
            </div>
          )}

          {/* thesis extracted */}
          <Rise show={s >= 1} reduce={reduce} className="rounded-xl border border-amber/25 bg-amber/10 p-2">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-amber">
              Thesis extracted
            </p>
            <p className="mt-1 text-[11px] leading-snug text-bone">
              &quot;Remote work reduces long-term productivity for early-career employees.&quot;
            </p>
          </Rise>

          {/* retrieval indicator */}
          <Rise show={s >= 2} reduce={reduce} className="flex justify-start">
            <div className="rounded-xl rounded-bl-sm border border-line bg-ink-700 px-2.5 py-1.5">
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-bone-dim">
                  pgvector · cosine search
                </span>
                <Dots />
              </div>
              <ScanBar active={active} />
            </div>
          </Rise>

          {/* related articles, classified */}
          <Rise show={s >= 3} reduce={reduce} className="flex flex-col gap-1.5">
            <RelationRow title="Remote Work Study, 2023" tag="Supports" color="emerald" />
            <RelationRow title="Office Culture Op-Ed" tag="Contradicts" color="rose" />
            <RelationRow title="Hybrid Models Report" tag="Extends" color="sky" />
          </Rise>
        </div>

        {/* verification footer */}
        <Rise show={s >= 4} reduce={reduce}>
          <p className="border-t border-line pt-1.5 font-mono text-[9px] leading-relaxed text-bone-faint">
            3/3 claims verified against source text before saving
          </p>
        </Rise>
      </div>
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* 02: Vaultify, encrypted upload with OTP verification                */
/* ------------------------------------------------------------------ */

const VAULT_STEPS = [1000, 1500, 1700, 1900, 2800];

function LockIcon({ locked, className }: { locked: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <rect x="5" y="11" width="14" height="9" rx="1.5" fill="currentColor" opacity="0.15" stroke="currentColor" strokeWidth="1.4" />
      <motion.g
        animate={{ y: locked ? 0 : -3, rotate: locked ? 0 : -8 }}
        transition={{ duration: 0.4, ease: EASE }}
        style={{ transformOrigin: "8px 11px" }}
      >
        <path
          d="M8 11V8a4 4 0 0 1 8 0v3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </motion.g>
      <circle cx="12" cy="15" r="1.3" fill="currentColor" />
    </svg>
  );
}

function OtpDigit({ n, delay }: { n: number; delay: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay, ease: EASE }}
      className="flex h-6 w-5 items-center justify-center rounded border border-amber/40 bg-amber/10 font-mono text-[11px] text-amber"
    >
      {n}
    </motion.span>
  );
}

function VaultDemo() {
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const active = inView && !reduce;
  const { step, cycle } = useTimeline(VAULT_STEPS, active);
  const s = reduce ? VAULT_STEPS.length : step;

  const badge = s === 0 ? "idle" : s === 1 ? "uploading" : s === 2 ? "encrypting" : s === 3 ? "verifying" : "stored";

  return (
    <DemoShell shellRef={ref}>
      <div
        key={reduce ? "static" : cycle}
        className="relative z-10 flex h-full flex-col gap-2 p-4 sm:p-5"
      >
        {/* header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone-dim">
              vaultify
            </span>
          </div>
          <span className="rounded border border-line px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-bone-faint">
            {badge}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-end gap-2 overflow-hidden">
          {s === 0 && (
            <div className="flex flex-1 items-center justify-center">
              <motion.div
                className="rounded-lg border border-dashed border-line px-5 py-4 text-center"
                animate={active ? { opacity: [0.6, 1, 0.6] } : { opacity: 0.8 }}
                transition={active ? { duration: 1.6, repeat: Infinity, ease: "easeInOut" } : undefined}
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone-faint">
                  drop file to upload
                </span>
              </motion.div>
            </div>
          )}

          {/* upload row */}
          <Rise show={s >= 1} reduce={reduce}>
            <div className="rounded-xl border border-line bg-ink-700 px-2.5 py-1.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-bone-dim">payroll-report.pdf</span>
                <span className="font-mono text-[9px] text-bone-faint">4.2 MB</span>
              </div>
              <ScanBar active={active && s === 1} />
            </div>
          </Rise>

          {/* encrypting row */}
          <Rise show={s >= 2} reduce={reduce} className="flex items-center gap-2 rounded-xl border border-line bg-ink-700 px-2.5 py-1.5">
            <LockIcon locked={s >= 2} className="h-4 w-4 text-amber" />
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-bone-dim">
              encrypting · AES-256
            </span>
            {s === 2 && <Dots />}
          </Rise>

          {/* OTP verification row */}
          <Rise show={s >= 3} reduce={reduce} className="rounded-xl border border-line bg-ink-700 px-2.5 py-1.5">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-bone-dim">
              verification code sent
            </p>
            <div className="mt-1.5 flex gap-1">
              {[4, 8, 2, 1].map((n, i) => (
                <OtpDigit key={i} n={n} delay={i * 0.12} />
              ))}
            </div>
          </Rise>
        </div>

        {/* stored toast */}
        <Rise show={s >= 4} reduce={reduce} className="flex items-center gap-1.5 rounded-md border border-emerald-400/40 bg-emerald-400/10 px-2 py-1">
          <span className="text-[9px] text-emerald-400">✓</span>
          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-emerald-300">
            stored · role: editor
          </span>
        </Rise>
      </div>
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* 03: PoliStore, AR tag scan and inventory lookup                     */
/* ------------------------------------------------------------------ */

const AR_STEPS = [1000, 1400, 1700, 2000, 2400];

// A small deterministic QR-style marker (three "eye" corners like a real tag).
const QR_ROWS = [
  [1, 1, 1, 0, 0, 1, 1, 1],
  [1, 0, 1, 0, 1, 0, 1, 0],
  [1, 0, 1, 0, 0, 1, 0, 1],
  [0, 1, 0, 1, 0, 1, 0, 0],
  [1, 0, 0, 1, 1, 0, 1, 1],
  [1, 0, 1, 0, 1, 0, 1, 0],
  [1, 1, 1, 0, 1, 0, 0, 1],
  [1, 0, 1, 0, 1, 1, 0, 1],
];

function QrTag() {
  const cell = 6;
  return (
    <svg width={cell * 8} height={cell * 8} viewBox={`0 0 ${cell * 8} ${cell * 8}`} className="text-bone">
      <rect width={cell * 8} height={cell * 8} fill="#ECE7DB" rx="2" />
      {QR_ROWS.map((row, y) =>
        row.map((v, x) =>
          v ? (
            <rect key={`${x}-${y}`} x={x * cell} y={y * cell} width={cell} height={cell} fill="#0B100E" />
          ) : null
        )
      )}
    </svg>
  );
}

function ArDemo() {
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const active = inView && !reduce;
  const { step, cycle } = useTimeline(AR_STEPS, active);
  const s = reduce ? AR_STEPS.length : step;
  const detected = s >= 1;

  return (
    <DemoShell shellRef={ref}>
      <div
        key={reduce ? "static" : cycle}
        className="relative z-10 flex h-full flex-col gap-2 p-4 sm:p-5"
      >
        {/* header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone-dim">
              polistore
            </span>
          </div>
          <span className="rounded border border-line px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-bone-faint">
            AR · Unity
          </span>
        </div>

        {/* viewfinder */}
        <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-md border border-line bg-ink-900/60">
          {!reduce && s < 1 && (
            <motion.div
              className="absolute inset-x-3 h-px bg-amber/70"
              style={{ top: "8%" }}
              animate={active ? { top: ["8%", "92%", "8%"] } : undefined}
              transition={active ? { duration: 2.2, repeat: Infinity, ease: "easeInOut" } : undefined}
            />
          )}

          <div className="relative">
            <QrTag />
            {detected && (
              <motion.span
                initial={reduce ? false : { opacity: 0, scale: 1.3 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="pointer-events-none absolute -inset-1.5 rounded-sm border-2 border-amber"
              />
            )}
          </div>

          {!detected && (
            <span className="absolute bottom-2 font-mono text-[9px] uppercase tracking-[0.16em] text-bone-faint">
              align tag in frame
            </span>
          )}
        </div>

        {/* lookup + record */}
        <div className="flex min-h-[64px] flex-col justify-end gap-1.5">
          <Rise show={s >= 2} reduce={reduce} className="flex items-center gap-1.5">
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-bone-dim">
              looking up asset · postgresql
            </span>
            {s === 2 && <Dots />}
          </Rise>

          <Rise show={s >= 3} reduce={reduce} className="rounded-lg border border-line bg-ink-700 px-2.5 py-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-bone">Rifle Rack R-114</span>
              <span className="flex items-center gap-1 font-mono text-[8px] uppercase tracking-[0.1em] text-emerald-300">
                <span className="h-1 w-1 rounded-full bg-emerald-400" /> in service
              </span>
            </div>
            <p className="mt-0.5 font-mono text-[9px] text-bone-faint">Armory B · last checked 2m ago</p>
          </Rise>

          <Rise show={s >= 4} reduce={reduce}>
            <p className="font-mono text-[9px] leading-relaxed text-bone-faint">
              record auto-updated · synced to portal
            </p>
          </Rise>
        </div>
      </div>
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */
/* 04: ChatSphere, real-time multi-user thread                         */
/* ------------------------------------------------------------------ */

const SPHERE_STEPS = [900, 1300, 1500, 1500, 2600];

function Bubble({
  align,
  author,
  children,
}: {
  align: "left" | "right";
  author: string;
  children: ReactNode;
}) {
  const isRight = align === "right";
  return (
    <div className={`flex flex-col ${isRight ? "items-end" : "items-start"}`}>
      <span className="mb-0.5 px-1 font-mono text-[8px] uppercase tracking-[0.12em] text-bone-faint">
        {author}
      </span>
      <div
        className={`max-w-[85%] rounded-2xl px-2.5 py-1.5 text-[11px] leading-snug ${
          isRight
            ? "rounded-br-sm border border-amber/25 bg-amber/10 text-bone"
            : "rounded-bl-sm border border-line bg-ink-700 text-bone-dim"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

function SphereDemo() {
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const active = inView && !reduce;
  const { step, cycle } = useTimeline(SPHERE_STEPS, active);
  const s = reduce ? SPHERE_STEPS.length : step;

  return (
    <DemoShell shellRef={ref}>
      <div
        key={reduce ? "static" : cycle}
        className="relative z-10 flex h-full flex-col gap-2 p-4 sm:p-5"
      >
        {/* header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone-dim">
              chatsphere
            </span>
          </div>
          <span className="rounded border border-line px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-bone-faint">
            Socket.IO
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-end gap-2 overflow-hidden">
          {s === 0 && (
            <div className="flex flex-1 items-center justify-center">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone-faint">
                connecting
                <span className="ml-1 inline-block h-3 w-[2px] translate-y-[2px] bg-amber animate-blink" />
              </span>
            </div>
          )}

          <Rise show={s >= 1} reduce={reduce} className="flex items-center gap-1.5">
            <motion.span
              className="h-1.5 w-1.5 rounded-full bg-emerald-400"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-bone-dim">
              142 online · socket connected
            </span>
          </Rise>

          <Rise show={s >= 2} reduce={reduce}>
            <Bubble align="left" author="maya">
              anyone else seeing lag on uploads?
            </Bubble>
          </Rise>

          <Rise show={s >= 3} reduce={reduce}>
            <Bubble align="right" author="you">
              <Typewriter
                text="nope, smooth here, might be your connection"
                play={s >= 3}
                reduce={reduce}
              />
            </Bubble>
          </Rise>
        </div>

        <Rise show={s >= 4} reduce={reduce}>
          <p className="border-t border-line pt-1.5 font-mono text-[9px] leading-relaxed text-bone-faint">
            delivered · 41ms · session synced via MongoDB Atlas
          </p>
        </Rise>
      </div>
    </DemoShell>
  );
}

/* ------------------------------------------------------------------ */

// Picks the right interactive demo for a project by its index.
export function ProjectDemo({ index }: { index: string }) {
  if (index === "01") return <ExtensionDemo />;
  if (index === "02") return <VaultDemo />;
  if (index === "03") return <ArDemo />;
  return <SphereDemo />;
}
