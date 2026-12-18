"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { IconArrowUpRight } from "@tabler/icons-react";
import { gsap } from "@/components/lenis-provider";
import { Button } from "@/components/ui/button";
import { useGsapScene } from "@/hooks/use-gsap";
import { site } from "@/lib/site";
import { SplitWords } from "@/components/motion/split-words";

const ParticleObject = dynamic(
  () =>
    import("@/components/canvasui/ParticleObject").then(
      (module) => module.ParticleObject,
    ),
  { ssr: false },
);

const footerLinks = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

/**
 * Closing contact. The last heading gets room, the two direct routes sit
 * right under it, and the particle mark stays as the brand's sign-off.
 */
export function SiteFooter() {
  const ref = useGsapScene<HTMLElement>((_ctx, scope) => {
    gsap.from("[data-footer-reveal]", {
      scrollTrigger: { trigger: scope, start: "top 82%" },
      y: 24,
      opacity: 0,
      stagger: 0.08,
      duration: 0.8,
      ease: "power3.out",
    });
  });

  return (
    <footer
      ref={ref}
      className="relative overflow-hidden bg-ink font-sans text-paper"
      aria-labelledby="footer-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-[-10%] w-[70%] select-none opacity-25 md:right-0 md:w-[48%]"
      >
        <ParticleObject
          src="/icon.svg"
          count={3200}
          size={3.2}
          sizeVariance={0.4}
          color="#ffffff"
          radius={140}
          strength={0.55}
          swirl={0.7}
          spring={1.15}
          damping={0.44}
          drift={0.18}
          scale={2.7}
          floatIntensity={0.2}
          rotationIntensity={0.06}
          floatSpeed={0.65}
          orbit={false}
          zoom={false}
          className="size-full"
        />
      </div>

      <div className="shell relative z-10 pt-28 pb-10 md:pt-40">
        <h2
          id="footer-heading"
          data-reveal="words"
          className="display-crop max-w-[14ch] font-display text-[clamp(2.75rem,8vw,8rem)] font-bold uppercase"
        >
          <SplitWords text="Tell us what needs work." />
        </h2>

        <div
          data-footer-reveal
          className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:items-end"
        >
          <p className="max-w-[40ch] text-lg leading-relaxed text-paper/75 md:col-span-5">
            Share the idea, product or process that needs attention. We will
            reply by email with a practical starting point.
          </p>
          <div className="flex flex-wrap items-center gap-3 md:col-span-7 md:justify-end">
            <Button
              asChild
              size="lg"
              className="bg-cobalt text-white hover:bg-paper hover:text-ink"
            >
              <a href={site.emailHref}>
                Email {site.email}
                <IconArrowUpRight data-icon="inline-end" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 bg-transparent text-paper hover:bg-white/10 hover:text-paper"
            >
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp {site.phone}
              </a>
            </Button>
          </div>
        </div>

        <p data-footer-reveal className="mt-8 text-base text-structure">
          {site.availability}. Remote and on-site work in South Africa, the DRC
          and worldwide.
        </p>

        <div className="mt-24 flex flex-col gap-6 border-t border-white/12 pt-8 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[0.9375rem] font-medium text-paper/70 outline-offset-4 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={site.founder.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[0.9375rem] font-medium text-paper/70 outline-offset-4 transition-colors hover:text-white"
            >
              GitHub
            </a>
          </nav>
          <p className="text-sm text-structure">
            © {new Date().getFullYear()} {site.name}. Founded by {site.founder.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
