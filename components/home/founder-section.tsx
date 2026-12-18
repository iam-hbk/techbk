"use client";

import { useState } from "react";
import { IconCheck, IconCopy, IconMail } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { SplitChars } from "@/components/motion/split-chars";

/**
 * Founder. Who leads the work, what he does, and the direct ways to
 * reach him, without the card chrome.
 */
export function FounderSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      aria-labelledby="founder-heading"
      className="border-t border-ink/10 bg-paper py-24 text-ink md:py-32"
    >
      <div className="shell grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-6">
          <h2
            id="founder-heading"
            data-reveal="scatter"
            className="display-crop font-display text-[clamp(2.5rem,6vw,5.75rem)] font-bold uppercase"
          >
            <SplitChars text={site.founder.name} />
          </h2>
          <p className="mt-4 text-lg font-semibold text-cobalt">
            {site.founder.role}
          </p>
        </div>

        <div data-reveal="up" className="md:col-span-6 md:pt-3">
          <p className="max-w-[50ch] font-display text-2xl leading-snug font-semibold text-balance md:text-3xl">
            Practical software leadership from first brief to long-term
            support.
          </p>
          <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-ink/75 text-pretty">
            Heritier Kaumbu founded TecHBK and leads its client work. He works
            across frontend and backend development, data, cloud infrastructure
            and technical consulting. His software is used by businesses,
            non-profit organisations and academic teams.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <a href={site.emailHref}>
                <IconMail data-icon="inline-start" aria-hidden="true" />
                Email the founder
              </a>
            </Button>
            <Button
              type="button"
              size="lg"
              variant="outline"
              onClick={handleCopy}
              aria-live="polite"
              className="border-ink/20"
            >
              {copied ? (
                <IconCheck data-icon="inline-start" aria-hidden="true" />
              ) : (
                <IconCopy data-icon="inline-start" aria-hidden="true" />
              )}
              {copied ? "Email address copied" : "Copy email address"}
            </Button>
          </div>

          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-base">
            <a
              href={site.founder.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ink underline decoration-ink/25 underline-offset-[6px] outline-offset-4 transition-colors hover:decoration-ink"
            >
              GitHub profile
            </a>
            <a
              href={site.founder.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ink underline decoration-ink/25 underline-offset-[6px] outline-offset-4 transition-colors hover:decoration-ink"
            >
              CV (PDF)
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
