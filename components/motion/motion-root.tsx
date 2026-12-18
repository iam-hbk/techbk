"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger } from "@/components/lenis-provider";

const EASE = "expo.out";

/**
 * One place that wires the page's scroll motion from data attributes, so
 * sections stay server components:
 *
 *   data-reveal="words"    masked words lift into place (use <SplitWords>)
 *   data-reveal="up"       block rises 28px as it fades in
 *   data-reveal="left"     block slides in from the left
 *   data-reveal="right"    block slides in from the right
 *   data-reveal="stagger"  children rise one after another
 *   data-scroll="line"     [data-line] rows slide past each other
 *   data-scroll="grow"     an inset, rounded frame opens to full bleed
 *   data-scroll="parallax" the picture inside drifts slower than its frame
 *
 * Reduced motion skips all of it and every part stays in place.
 */
export function MotionRoot() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ctx: gsap.Context | undefined;
    let cancelled = false;

    document.fonts.ready.then(() => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        // Anything already on screen waits for the route curtain to lift.
        const d = (el: Element) => (ScrollTrigger.isInViewport(el, 0.05) ? 0.55 : 0);
        const at = (el: Element, start = "top 86%") => ({
          trigger: el,
          start,
          once: true,
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal='words']").forEach((el) => {
          gsap.from(el.querySelectorAll(".sw-i"), {
            yPercent: 115,
            rotate: 4,
            duration: 1.1,
            ease: EASE,
            stagger: 0.06,
            delay: d(el),
            scrollTrigger: at(el, "top 90%"),
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal='up']").forEach((el) => {
          gsap.from(el, {
            y: 28,
            opacity: 0,
            duration: 0.9,
            ease: EASE,
            delay: d(el),
            scrollTrigger: at(el),
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal='left'], [data-reveal='right']").forEach((el) => {
          const dir = el.dataset.reveal === "left" ? -1 : 1;
          gsap.from(el, {
            xPercent: dir * 12,
            x: dir * 40,
            opacity: 0,
            duration: 1.2,
            ease: EASE,
            delay: d(el),
            scrollTrigger: at(el, "top 82%"),
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal='stagger']").forEach((el) => {
          gsap.from(el.children, {
            y: 36,
            opacity: 0,
            duration: 0.9,
            ease: EASE,
            stagger: 0.08,
            delay: d(el),
            scrollTrigger: at(el),
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-scroll='line']").forEach((el) => {
          el.querySelectorAll<HTMLElement>("[data-line]").forEach((row, i) => {
            const dir = i % 2 === 0 ? -1 : 1;
            gsap.fromTo(
              row,
              { xPercent: dir * -14 },
              {
                xPercent: dir * 6,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.6,
                },
              }
            );
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-scroll='grow']").forEach((el) => {
          const media = el.querySelector("img, video");
          gsap.fromTo(
            el,
            { clipPath: "inset(14% 12% 14% 12% round 28px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 0px)",
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                end: "center 55%",
                scrub: 0.6,
              },
            }
          );
          if (media) {
            gsap.fromTo(
              media,
              { scale: 1.25 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top 90%",
                  end: "center 55%",
                  scrub: 0.6,
                },
              }
            );
          }
        });

        gsap.utils.toArray<HTMLElement>("[data-scroll='parallax']").forEach((el) => {
          const media = el.querySelector("img, video");
          if (!media) return;
          gsap.fromTo(
            media,
            { yPercent: -8, scale: 1.16 },
            {
              yPercent: 8,
              scale: 1.16,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });
      });
      ScrollTrigger.refresh();
    });

    // Measure again once the new page has finished rising into place.
    const settle = window.setTimeout(() => ScrollTrigger.refresh(), 1400);

    return () => {
      cancelled = true;
      window.clearTimeout(settle);
      ctx?.revert();
    };
  }, [pathname]);

  return null;
}
