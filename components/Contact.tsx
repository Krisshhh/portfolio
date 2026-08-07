"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { profile } from "@/lib/content";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.11-3.2.7-3.88-1.36-3.88-1.36-.52-1.34-1.28-1.7-1.28-1.7-1.04-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.24 2.76.12 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.28 5.68.42.36.78 1.07.78 2.17 0 1.56-.01 2.82-.01 3.2 0 .3.2.66.79.55A10.52 10.52 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.47v6.27zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

type Status = "idle" | "submitting" | "success" | "error";

// Public Web3Forms access key, read from env (see .env.example).
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

// Rejects plain text / malformed addresses before anything gets sent.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = new FormData(form);

    const email = String(data.get("email") || "").trim();
    if (!EMAIL_PATTERN.test(email)) {
      setStatus("error");
      setErrorMsg("That doesn't look like a valid email address.");
      return;
    }

    // Guard: if the key is missing, fail loudly rather than silently posting.
    if (!WEB3FORMS_KEY) {
      setStatus("error");
      setErrorMsg(
        "Form isn't configured yet: the access key is missing. Reach me by email meanwhile."
      );
      return;
    }
    data.append("access_key", WEB3FORMS_KEY);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setErrorMsg(
          json.message ||
            "Something went wrong sending that. Try again, or reach me directly below."
        );
      }
    } catch {
      setStatus("error");
      setErrorMsg(
        "Couldn't reach the server. Check your connection, or reach me directly by email."
      );
    }
  }

  const fieldClass =
    "w-full rounded-lg border border-line bg-ink-800 px-4 py-3 text-bone placeholder:text-bone-faint transition-colors focus:border-amber focus:outline-none";
  const labelClass =
    "mb-2 block font-mono text-xs uppercase tracking-[0.2em] text-bone-dim";

  return (
    <section id="contact" className="scroll-mt-24 py-28 sm:py-36">
      <div className="shell">
        <SectionHeader
          eyebrow="Contact"
          index="/ 05"
          title="Have a system worth building? Let's talk."
        />

        <div className="mt-14 grid gap-14 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-7">
            <Reveal>
              <form onSubmit={handleSubmit} noValidate>
                {/* Web3Forms metadata */}
                <input type="hidden" name="subject" value="New message from portfolio" />
                <input type="hidden" name="from_name" value="Portfolio Contact Form" />
                {/* Honeypot: bots fill this, humans never see it */}
                <input
                  type="checkbox"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelClass}>
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      pattern="[^\s@]+@[^\s@]+\.[^\s@]+"
                      title="Enter a valid email address"
                      autoComplete="email"
                      placeholder="you@company.com"
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <label htmlFor="message" className={labelClass}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="What are you building, and where do I fit?"
                    className={`${fieldClass} resize-y`}
                  />
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3 font-mono text-sm uppercase tracking-[0.16em] text-ink-900 transition-colors hover:bg-amber-bright disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "submitting" ? "Sending…" : "Send message"}
                  </button>

                  {/* Live status region for screen readers */}
                  <p aria-live="polite" className="font-mono text-sm">
                    {status === "success" && (
                      <span className="text-amber">
                        Sent. I'll get back to you soon.
                      </span>
                    )}
                    {status === "error" && (
                      <span className="text-bone-dim">{errorMsg}</span>
                    )}
                  </p>
                </div>
              </form>
            </Reveal>
          </div>

          {/* Direct channels */}
          <div className="lg:col-span-4 lg:col-start-9">
            <Reveal delay={0.1}>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-bone-faint">
                Or reach me directly
              </p>

              <a
                href={`mailto:${profile.email}`}
                className="mt-5 flex items-center justify-between gap-3 rounded-lg border border-amber/40 px-5 py-4 transition-colors hover:bg-amber hover:text-ink-900"
              >
                <span className="font-mono text-sm uppercase tracking-[0.14em]">
                  Email me
                </span>
                <span aria-hidden="true">→</span>
              </a>

              <div className="mt-8 flex items-center gap-4">
                <a
                  href={profile.github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-12 w-12 items-center justify-center rounded-lg border border-line text-bone-dim transition-colors hover:border-amber/50 hover:text-amber"
                >
                  <GitHubIcon className="h-6 w-6" />
                </a>
                <a
                  href={profile.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-12 w-12 items-center justify-center rounded-lg border border-line text-bone-dim transition-colors hover:border-amber/50 hover:text-amber"
                >
                  <LinkedInIcon className="h-6 w-6" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
