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
        },
      });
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
