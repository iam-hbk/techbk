"use client";

import Image from "next/image";
import Link from "next/link";
import { gsap } from "@/components/lenis-provider";
import { ChevronMorph } from "@/components/motion/chevron-morph";
import { logoIn, split } from "@/lib/chevron-poses";
import { SplitChars } from "@/components/motion/split-chars";
import { useGsapScene } from "@/hooks/use-gsap";
import { caseStudies } from "@/lib/work";

/**
 * The page's big moment. On a laptop the work section is held while the
 * scroll pans all eleven projects sideways past the visitor, each card
 * riding up or down against the pan, a cobalt line tracking progress.
 * On phones and under reduced motion it is a plain index to browse by
 * picture or name.
 */
export function SelectedWork() {
  const ref = useGsapScene<HTMLElement>((_ctx, scope) => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const stage = scope.querySelector<HTMLElement>("[data-gallery-stage]");
      const track = scope.querySelector<HTMLElement>("[data-gallery-track]");
      if (!stage || !track) return;

      const distance = () => track.scrollWidth - window.innerWidth;

      const pan = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
      pan
        .to(track, { x: () => -distance(), ease: "none" }, 0)
        .fromTo(
          "[data-gallery-progress]",
          { scaleX: 0 },
          { scaleX: 1, ease: "none" },
          0
        );

      gsap.utils.toArray<HTMLElement>("[data-gallery-card]").forEach((card, i) => {
        const lift = i % 2 === 0 ? 1 : -1;
        gsap.fromTo(
          card,
          { y: lift * 70, rotate: lift * 1.5 },
          {
            y: lift * -70,
            rotate: lift * -1.5,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              containerAnimation: pan,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          }
        );
        const img = card.querySelector("img");
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.12, xPercent: -3 },
            {
              scale: 1.02,
              xPercent: 3,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                containerAnimation: pan,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          );
        }
      });
    });
  });

  return (
    <section
      ref={ref}
      aria-labelledby="work-heading"
      className="bg-ink text-paper"
    >
      <div
        data-gallery-stage
        className="relative flex flex-col overflow-hidden py-24 md:py-32 lg:motion-safe:h-svh lg:motion-safe:justify-center lg:motion-safe:py-0"
      >
        <div className="shell grid gap-6 md:grid-cols-12 md:items-end lg:motion-safe:pt-24">
          <h2
            id="work-heading"
            data-reveal="chars"
            className="display-crop font-display text-[clamp(2.25rem,5vw,4.75rem)] font-bold uppercase md:col-span-8"
          >
            <SplitChars text="Work our clients use." />
          </h2>
          <p className="max-w-[44ch] text-lg leading-relaxed text-paper/70 md:col-span-4">
            {caseStudies.length} projects, each published with the client’s
            approval.
          </p>
        </div>

        {/* Laptop: the held, sideways gallery */}
        <div className="hidden lg:motion-safe:block">
          <ul
            data-gallery-track
            className="mt-14 flex w-max items-center gap-[4vw] pr-[8vw] pl-[clamp(1.25rem,4vw,4rem)]"
          >
            {caseStudies.map((study) => (
              <li key={study.slug} data-gallery-card className="w-[34vw] shrink-0">
                <Link
                  href={`/work/${study.slug}`}
                  className="group block outline-offset-4"
                >
                  <span className="block overflow-hidden rounded-md bg-navy">
                    <Image
                      src={study.image}
                      alt=""
                      width={1440}
                      height={900}
                      sizes="34vw"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </span>
                  <span className="mt-5 flex items-baseline justify-between gap-6">
                    <span className="font-display text-2xl font-bold transition-colors group-hover:text-structure">
                      {study.name}
                    </span>
                    <span className="shrink-0 text-sm text-paper/60">
                      {study.industry.split(" — ")[0]}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
            <li className="w-[24vw] shrink-0">
              <Link
                href="/work"
                className="font-display text-4xl leading-tight font-bold text-paper underline decoration-cobalt decoration-4 underline-offset-[10px] outline-offset-4 transition-colors hover:text-structure"
              >
                Read all {caseStudies.length} case studies
              </Link>
            </li>
          </ul>
          <div className="shell mt-14 pb-10">
            <div className="relative h-0.5 w-full bg-white/12">
              <ChevronMorph
                wide
                poses={[logoIn, split]}
          anchor="split"
                trigger="[data-gallery-stage]"
                start="top 75%"
                end="top top"
                className="absolute -inset-x-10 top-1/2 h-10 -translate-y-1/2"
              />
              <div
                data-gallery-progress
                className="h-full w-full origin-left bg-cobalt"
              />
            </div>
          </div>
        </div>

        {/* Phones and tablets: the index */}
        <div className="shell lg:motion-safe:hidden">
          <ul data-reveal="stagger" className="mt-14 grid gap-x-8 sm:grid-cols-2">
            {caseStudies.map((study) => (
              <li key={study.slug} className="border-t border-white/12">
                <Link
                  href={`/work/${study.slug}`}
                  className="group grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-5 py-5 outline-offset-4"
                >
                  <span className="block overflow-hidden rounded-sm bg-navy">
                    <Image
                      src={study.image}
                      alt=""
                      width={480}
                      height={300}
                      sizes="120px"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-lg font-bold leading-snug">
                      {study.name}
                    </span>
                    <span className="mt-1 block text-sm leading-snug text-paper/60">
                      {study.industry.split(" — ")[0]}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/work"
            className="mt-12 inline-flex min-h-11 items-center text-base font-semibold text-paper underline decoration-paper/30 underline-offset-[6px] outline-offset-4 transition-colors hover:decoration-paper"
          >
            Read all {caseStudies.length} case studies
          </Link>
        </div>
      </div>
    </section>
  );
}
