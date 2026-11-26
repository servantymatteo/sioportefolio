"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { PORTFOLIO_OWNER } from "@/data/portfolio";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const email = PORTFOLIO_OWNER.email.toLowerCase();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* presse-papiers refusé : le lien mailto reste disponible */
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-titre" className="bg-ink text-[#f2f0ea]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <h2 id="contact-titre" className="text-[1.9rem] font-semibold tracking-tight sm:text-[2.4rem]">
          Contact
        </h2>
        <p className="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-[#c9c6bf]">
          Une question sur mon parcours, l&apos;alternance ou un projet de ce portfolio : écrivez-moi.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href={`mailto:${email}`}
            className="text-xl font-medium underline decoration-[#6b6860] underline-offset-[0.25em] transition-colors hover:decoration-[#f2f0ea] sm:text-2xl"
          >
            {email}
          </a>
          <button
            type="button"
            onClick={copy}
            className="btn w-fit border-[#4a4842] text-[#f2f0ea] hover:border-[#f2f0ea]"
            aria-live="polite"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                Adresse copiée
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                Copier l&apos;adresse
              </>
            )}
          </button>
        </div>

        <footer className="mt-20 flex flex-col gap-2 border-t border-[#34332f] pt-6 text-sm text-[#a9a69e] sm:flex-row sm:justify-between">
          <p>© 2026 {PORTFOLIO_OWNER.fullName} · BTS SIO SISR, M2S Formation</p>
          <a href={PORTFOLIO_OWNER.github} target="_blank" rel="noopener" className="inline-flex min-h-11 w-fit items-center hover:text-[#f2f0ea]">
            GitHub
          </a>
        </footer>
      </div>
    </section>
  );
}
