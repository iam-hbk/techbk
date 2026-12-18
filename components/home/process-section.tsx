"use client";

import { gsap } from "@/components/lenis-provider";
import { useGsapScene } from "@/hooks/use-gsap";
import { processSteps } from "@/lib/process";

/**
 * Process. The seven stages on one cobalt line, drawn as the visitor
 * scrolls. Reduced motion shows the finished line.
 */
export function ProcessSection() {
  const ref = useGsapScene<HTMLElement>(() => {
    const mm = gsap.matchMedia();

    // Wide screens: one cobalt line runs through the seven stages and
    // switches each one on as it arrives.
    mm.add("(min-width: 1280px)", () => {
      const steps = gsap.utils.toArray<HTMLElement>("[data-process-step]");
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "[data-process-steps]",
          start: "top 78%",
          end: "bottom 45%",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      // The ">" of the mark rides the head of the line, step to step.
      const pointer = document.querySelector<HTMLElement>("[data-process-pointer]");
      if (pointer) {
        tl.fromTo(
          pointer,
          { x: 0 },
          {
            x: () => (pointer.parentElement?.offsetWidth ?? 0) - pointer.offsetWidth,
            ease: "none",
            duration: 1,
          },
          0
        );
      }
      tl.fromTo(
        "[data-process-line]",
        { scaleX: 0 },
        { scaleX: 1, ease: "none", transformOrigin: "left center", duration: 1 },
        0
      );
      steps.forEach((step, i) => {
        const at = (i / steps.length) * 0.95;
        tl.fromTo(
          step.querySelector("[data-process-node]"),
          { scale: 0, rotate: -90 },
          { scale: 1, rotate: 0, ease: "back.out(3)", duration: 0.08 },
          at
        ).fromTo(
          step.querySelectorAll("h3, p"),
          { opacity: 0.15, y: 18 },
          { opacity: 1, y: 0, ease: "power2.out", duration: 0.12, stagger: 0.02 },
          at
        );
      });
    });

    // Narrower screens: each stage switches on as it reaches the middle.
    mm.add("(max-width: 1279px)", () => {
      gsap.utils.toArray<HTMLElement>("[data-process-step]").forEach((step) => {
        gsap.fromTo(
          step,
          { opacity: 0.2, x: -24 },
          {
            opacity: 1,
            x: 0,
            ease: "none",
            scrollTrigger: { trigger: step, start: "top 85%", end: "top 55%", scrub: 0.5 },
          }
        );
      });
    });
  });

  return (
    <section
      ref={ref}
      id="process"
      aria-labelledby="process-heading"
      className="scroll-mt-16 bg-paper py-24 text-ink md:py-32"
    >
      <div className="shell">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2
            id="process-heading"
            data-reveal="up"
            className="display-crop font-display text-[clamp(2.25rem,5vw,4.75rem)] font-bold uppercase md:col-span-6"
          >
            How we work.
          </h2>
          <p className="max-w-[44ch] text-lg leading-relaxed text-ink/70 md:col-span-5 md:col-start-8">
            Each project is different. We begin by understanding the problem,
            agree on the work and deliver it in reviewable steps.
          </p>
        </div>

        <div className="relative mt-16 md:mt-20">
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 hidden h-0.5 w-full bg-ink/10 xl:block"
          >
            <div data-process-line className="h-full w-full bg-cobalt" />
          </div>
          <div
            aria-hidden="true"
            data-process-pointer
            data-chev-anchor="FORWARD"
            className="absolute -top-4 left-0 z-10 hidden h-8 w-[2.8rem] xl:block"
          >
            <svg
              aria-hidden="true"
              viewBox="100 0 100 142"
              className="block h-full w-auto text-cobalt"
            >
              <path
                fill="currentColor"
                fillOpacity={0.55}
                d="M108.617 6.10988C114.857 -1.20431 125.845 -2.07488 133.159 4.16541L192.004 54.37C199.318 60.6102 200.188 71.5983 193.948 78.9125C187.708 86.2267 176.72 87.0972 169.406 80.857L110.561 30.6524C103.247 24.4121 102.377 13.4241 108.617 6.10988Z"
              />
              <path
                fill="currentColor"
                d="M113.879 136.664C107.136 129.811 107.226 118.788 114.08 112.046L170.383 56.6557C177.236 49.913 188.259 50.0031 195.001 56.8569C201.744 63.7107 201.654 74.7328 194.8 81.4755L138.497 136.866C131.644 143.608 120.621 143.518 113.879 136.664Z"
              />
            </svg>
          </div>

          <ol
            data-process-steps
            className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 xl:gap-x-6"
          >
            {processSteps.map((step) => (
              <li
                key={step.index}
                data-process-step
                className="relative border-t-2 border-cobalt pt-6 xl:border-t-0 xl:pt-8"
              >
                <span
                  aria-hidden="true"
                  data-process-node
                  className="absolute -top-[5px] left-0 hidden size-3 bg-cobalt xl:block"
                />
                <h3 className="font-display text-2xl font-bold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink/70">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
