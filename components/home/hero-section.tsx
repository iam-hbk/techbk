"use client";

import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";

import { gsap } from "@/components/lenis-provider";
import { Button } from "@/components/ui/button";
import { useGsapScene } from "@/hooks/use-gsap";
import { site } from "@/lib/site";

const LEFT_PATHS = [
  {
    d: "M91.3831 135.754C85.1429 143.069 74.1548 143.939 66.8406 137.699L7.99636 87.4943C0.682189 81.254 -0.188364 70.2659 6.05191 62.9518C12.2922 55.6376 23.2802 54.767 30.5944 61.0073L89.4387 111.212C96.7529 117.452 97.6234 128.44 91.3831 135.754Z",
    o: 0.55,
  },
  {
    d: "M86.1213 5.19992C92.864 12.0537 92.7739 23.0759 85.9201 29.8185L29.6174 85.2085C22.7636 91.9512 11.7415 91.8611 4.99878 85.0073C-1.74389 78.1535 -1.65381 67.1314 5.19998 60.3887L61.5027 4.99871C68.3565 -1.74397 79.3787 -1.65389 86.1213 5.19992Z",
    o: 1,
  },
];
const RIGHT_PATHS = [
  {
    d: "M108.617 6.10988C114.857 -1.20431 125.845 -2.07488 133.159 4.16541L192.004 54.37C199.318 60.6102 200.188 71.5983 193.948 78.9125C187.708 86.2267 176.72 87.0972 169.406 80.857L110.561 30.6524C103.247 24.4121 102.377 13.4241 108.617 6.10988Z",
    o: 0.55,
  },
  {
    d: "M113.879 136.664C107.136 129.811 107.226 118.788 114.08 112.046L170.383 56.6557C177.236 49.913 188.259 50.0031 195.001 56.8569C201.744 63.7107 201.654 74.7328 194.8 81.4755L138.497 136.866C131.644 143.608 120.621 143.518 113.879 136.664Z",
    o: 1,
  },
];

function Bracket({ side }: { side: "left" | "right" }) {
  const paths = side === "left" ? LEFT_PATHS : RIGHT_PATHS;
  return (
    <svg
      data-bracket={side}
      viewBox={side === "left" ? "0 0 100 142" : "100 0 100 142"}
      fill="none"
      aria-hidden="true"
      className="h-full w-auto shrink-0 text-cobalt"
    >
      {paths.map((p) => (
        <path key={p.d.slice(0, 12)} d={p.d} fill="currentColor" fillOpacity={p.o} />
      ))}
    </svg>
  );
}

/**
 * Opening. The TecHBK mark, a pair of code brackets, comes together on
 * load beside the offer. As the visitor starts to scroll, the < and >
 * ease apart; the same four pieces then travel down the page (see
 * ChevronTrail). The rest of the page rises over this screen.
 */
export function HeroSection() {
  const ref = useGsapScene<HTMLElement>((_ctx, scope) => {
    gsap
      .timeline({ delay: 0.45 })
      .from("[data-hero-line]", {
        y: 18,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        stagger: 0.08,
      })
      .from(
        "[data-hero-foot] > *",
        { y: 16, opacity: 0, duration: 0.9, ease: "power2.out", stagger: 0.08 },
        0.3
      );

    gsap.from("[data-bracket]", {
      xPercent: (i) => (i === 0 ? -140 : 140),
      opacity: 0,
      duration: 1.3,
      ease: "expo.out",
      delay: 0.55,
    });

    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      // While the screen is held, the brackets part into "<  >".
      gsap.to("[data-bracket]", {
        x: (i) => (i === 0 ? -1 : 1) * scope.offsetWidth * 0.06,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: scope,
          start: "top top",
          end: () => `+=${window.innerHeight * 0.5}`,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
    });
  });

  return (
    <section
      ref={ref}
      aria-labelledby="hero-heading"
      className="relative z-0 bg-ink text-paper md:motion-safe:h-[250svh]"
    >
      <div className="relative flex min-h-[100svh] flex-col overflow-hidden md:sticky md:top-0 md:h-svh">
        <div
          aria-hidden="true"
          className="relative mt-24 flex h-[24svh] items-center justify-center md:absolute md:top-[14%] md:right-[8%] md:mt-0 md:h-[36%] md:w-[44%]"
        >
          <div className="flex h-full items-center">
            <Bracket side="left" />
            <Bracket side="right" />
          </div>
        </div>

        <div className="shell flex flex-1 flex-col justify-end pt-10 pb-10 md:pb-14">
          <h1
            id="hero-heading"
            className="display-crop font-display text-[clamp(2.4rem,9.6vw,4rem)] font-bold uppercase md:text-[clamp(3.5rem,5.4vw,6.5rem)]"
          >
            <span className="block overflow-hidden pb-[0.06em]">
              <span data-hero-line className="block origin-bottom-left">
                Software,
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span data-hero-line className="block origin-bottom-left text-structure">
                built for the way
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span data-hero-line className="block origin-bottom-left text-structure">
                your organisation works.
              </span>
            </span>
          </h1>

          <div
            data-hero-foot
            className="mt-8 grid gap-6 md:mt-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end"
          >
            <p className="max-w-[38ch] text-lg leading-relaxed text-paper/85 md:text-xl">
              We design, build and maintain websites, platforms and internal
              tools. Based in South Africa and the DRC, we work with clients
              wherever they are.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button
                asChild
                size="lg"
                className="bg-cobalt text-white hover:bg-paper hover:text-ink"
              >
                <a href={site.emailHref}>
                  Email us
                  <IconArrowUpRight data-icon="inline-end" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/30 bg-transparent text-paper hover:bg-white/10 hover:text-paper"
              >
                <Link href="/work">See our work</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
