"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { CONTACT_LINKS, PROFILE } from "@/data/portfolio";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: ignore if clipboard is unavailable
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-20 border-t border-border">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-widest text-fg-subtle">
            04 / Contact
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            Let&apos;s Connect
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-fg-muted">
            I am open to software engineering or AI internship opportunities in
            Hanoi and remote collaborations on open-source or student-led
            products.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-md bg-fg px-4 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              <Mail className="h-4 w-4" />
              <span>Send Email</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 font-mono text-xs text-fg-muted transition-colors hover:border-fg-subtle hover:text-fg"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-accent" />
                  <span className="text-fg">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
          {CONTACT_LINKS.map((item) => (
            <a
              key={item.platform}
              href={item.href}
              target={item.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={item.href.startsWith("mailto:") ? undefined : "noreferrer"}
              className="group flex items-center justify-between rounded-xl border border-border bg-surface p-4 transition-colors hover:border-fg-subtle/60 hover:bg-surface-hover"
            >
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
                  {item.platform}
                </p>
                <p className="mt-1 truncate text-sm font-medium text-fg">
                  {item.handle}
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-fg-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
