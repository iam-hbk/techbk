"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";

import { gsap } from "@/components/lenis-provider";
import { Button } from "@/components/ui/button";
import { useGsapScene } from "@/hooks/use-gsap";
import { site } from "@/lib/site";
import { caseStudies } from "@/lib/work";

/** Three projects shown inside the opening's window, none repeated below. */
const SHOW = ["scent-by-bnice", "amiez-studio", "teach"]
  .map((slug) => caseStudies.find((c) => c.slug === slug))
  .filter((c): c is (typeof caseStudies)[number] => Boolean(c));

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
      className="h-[36%] w-auto shrink-0 text-cobalt md:h-[72%]"
    >
      {paths.map((p) => (
        <path key={p.d.slice(0, 12)} d={p.d} fill="currentColor" fillOpacity={p.o} />
      ))}
    </svg>
  );
}

/**
 * Opening. The TecHBK mark is a pair of code brackets. It forms on load;
 * then, as the visitor scrolls, the < and > slide apart and open into a
 * window that shows real client work, one project after another, while
 * the offer stays put. The rest of the page then rises over it.
 *
 * At rest (reduced motion, no script) the brackets stand open around the
 * first project.
 */
export function HeroSection() {
  const winRef = useRef<HTMLDivElement>(null);

  const ref = useGsapScene<HTMLElement>((_ctx, scope) => {
    const win = winRef.current;
    if (!win) return;
    const meet = () =>
      win.offsetWidth / 2 + parseFloat(getComputedStyle(win).marginLeft || "0");
    const closed = "inset(50% 50% 50% 50% round 14px)";
    const open = "inset(0% 0% 0% 0% round 14px)";

    gsap
      .timeline({ delay: 0.45 })
      .from("[data-hero-line]", {
        yPercent: 110,
        rotate: 3,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.11,
      })
      .from(
        "[data-hero-foot] > *",
        { y: 30, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.1 },
        0.4
      );

    const mm = gsap.matchMedia();

    // Laptop and up: the mark forms, then the first screen of scroll
    // opens it and steps through the projects.
    mm.add("(min-width: 768px)", () => {
      gsap.set("[data-bracket='left']", { x: () => meet() });
      gsap.set("[data-bracket='right']", { x: () => -meet() });
      gsap.set(win, { clipPath: closed });
      gsap.set("[data-shot]:not(:first-child)", { yPercent: 102, opacity: 1 });
      gsap.set("[data-shot-name]", { opacity: 0, y: 12 });

      gsap.from("[data-bracket]", {
        xPercent: (i) => (i === 0 ? -140 : 140),
        opacity: 0,
        duration: 1.3,
        ease: "expo.out",
        delay: 0.55,
      });

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: scope,
          start: "top top",
          end: () => `+=${window.innerHeight}`,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      // The brackets part first; the window opens behind them only once
      // they are well clear, from a thin line out to its full size.
      tl.to("[data-bracket]", { x: 0, duration: 0.2, ease: "power3.inOut" }, 0.02)
        .fromTo(
          win,
          { clipPath: closed },
          { clipPath: "inset(49.5% 6% 49.5% 6% round 14px)", duration: 0.05, ease: "power2.out", immediateRender: false },
          0.17
        )
        .to(win, { clipPath: open, duration: 0.12, ease: "expo.out" }, 0.22)
        .from(win.querySelectorAll("[data-shot]:first-child img"), { scale: 1.25, duration: 0.2, ease: "power2.out" }, 0.22)
        .to("[data-shot-name]:nth-child(1)", { opacity: 1, y: 0, duration: 0.06 }, 0.3);
      SHOW.slice(1).forEach((_, k) => {
        const at = 0.44 + k * 0.26;
        // The brackets pinch in and spring back as each project changes.
        tl.to("[data-bracket]", { x: (i: number) => (i === 0 ? 18 : -18), duration: 0.05, ease: "power2.in" }, at - 0.02)
          .to("[data-bracket]", { x: 0, duration: 0.09, ease: "back.out(2.5)" }, at + 0.03)
          .to(`[data-shot]:nth-child(${k + 2})`, { yPercent: 0, duration: 0.18 }, at)
          .to(`[data-shot]:nth-child(${k + 1}) img`, { scale: 0.92, opacity: 0.35, duration: 0.18 }, at)
          .to(`[data-shot-name]:nth-child(${k + 1})`, { opacity: 0, y: -12, duration: 0.06 }, at)
          .to(`[data-shot-name]:nth-child(${k + 2})`, { opacity: 1, y: 0, duration: 0.06 }, at + 0.1);
      });
      tl.to({}, { duration: 0.06 }, 0.94);
    });

    // Phones: the brackets slide in around the window, then the projects
    // change on their own every few seconds.
    mm.add("(max-width: 767px)", () => {
      gsap.from("[data-bracket]", {
        xPercent: (i) => (i === 0 ? -160 : 160),
        opacity: 0,
        duration: 1.2,
        ease: "expo.out",
        delay: 0.5,
      });
      gsap.from(win, { clipPath: closed, duration: 1, ease: "expo.out", delay: 0.8 });
      gsap.set("[data-shot]:not(:first-child)", { yPercent: 102, opacity: 1 });
      const n = SHOW.length;
      const loop = gsap.timeline({ repeat: -1, delay: 3 });
      for (let k = 0; k < n; k++) {
        const next = (k + 1) % n;
        const at = k * 3;
        loop
          .set("[data-shot]", { zIndex: 0 }, at)
          .set(`[data-shot]:nth-child(${k + 1})`, { zIndex: 1 }, at)
          .set(`[data-shot]:nth-child(${next + 1})`, { zIndex: 2, yPercent: 102 }, at)
          .to(`[data-shot]:nth-child(${next + 1})`, { yPercent: 0, duration: 0.9, ease: "expo.inOut" }, at)
          .to(`[data-shot-name]:nth-child(${k + 1})`, { opacity: 0, duration: 0.3 }, at)
          .to(`[data-shot-name]:nth-child(${next + 1})`, { opacity: 1, duration: 0.4 }, at + 0.5);
      }
    });
  });

  return (
    <section
      ref={ref}
      aria-labelledby="hero-heading"
      className="relative z-0 bg-ink text-paper md:motion-safe:h-[300svh]"
    >
      <div className="relative flex min-h-[100svh] flex-col overflow-hidden md:sticky md:top-0 md:h-svh">
        {/* The mark and the work it opens onto */}
        <div
          aria-hidden="true"
          className="relative mt-20 flex h-[36svh] flex-col items-center justify-center px-4 md:absolute md:top-[10%] md:right-[3%] md:mt-0 md:h-[46%] md:w-[64%] md:px-0"
        >
          <div className="flex h-full w-full min-h-0 items-center justify-center">
            <Bracket side="left" />
            <div
              ref={winRef}
              className="relative mx-[2%] aspect-[16/10] h-[56%] shrink-0 overflow-hidden md:h-[82%] rounded-[14px] bg-navy shadow-[0_40px_90px_-40px_rgba(40,85,245,0.55)]"
            >
              {SHOW.map((study, i) => (
                <div
                  key={study.slug}
                  data-shot
                  className={i === 0 ? "absolute inset-0" : "absolute inset-0 opacity-0"}
                  style={{ zIndex: i }}
                >
                  <Image
                    src={study.image}
                    alt=""
                    fill
                    priority={i === 0}
                    sizes="(min-width: 768px) 40vw, 70vw"
                    className="object-cover object-top"
                  />
                </div>
              ))}
            </div>
            <Bracket side="right" />
          </div>
          <div className="relative mt-3 h-6 w-full text-center text-sm text-paper/70 md:mt-4 md:text-base">
            {SHOW.map((study, i) => (
              <p
                key={study.slug}
                data-shot-name
                className={i === 0 ? "absolute inset-x-0 top-0" : "absolute inset-x-0 top-0 opacity-0"}
              >
                {study.name}, {study.industry.split(" — ")[0].toLowerCase()}
              </p>
            ))}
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
