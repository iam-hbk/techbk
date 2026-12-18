import Image from "next/image";
import Link from "next/link";
import { getCaseStudy } from "@/lib/work";
import { ChevronMorph } from "@/components/motion/chevron-morph";
import { CHECK, LOGO } from "@/lib/chevron-poses";
import { SplitWords } from "@/components/motion/split-words";

/**
 * Example. One client's starting point next to what they run today,
 * told with the approved IFCM case study facts.
 */
export function ExampleSection() {
  const study = getCaseStudy("ifcm-camp");
  if (!study) return null;

  return (
    <section
      aria-labelledby="example-heading"
      className="bg-paper py-16 text-ink md:py-20"
    >
      <div className="shell">
        <div className="relative">
        <ChevronMorph
          poses={[LOGO, CHECK]}
          anchor="CHECK"
          start="top 80%"
          end="top 30%"
          className="absolute top-1/2 right-0 hidden aspect-[200/142] h-28 -translate-y-1/2 md:block lg:h-40"
        />
        <h2
          id="example-heading"
          data-reveal="words"
          className="display-crop max-w-[20ch] font-display text-[clamp(2rem,4vw,3.75rem)] font-bold uppercase text-balance"
        >
          <SplitWords text="From bank transfers to check‑in at the gate." />
        </h2>
        </div>

        <div className="mt-10 grid gap-8 md:mt-12 md:grid-cols-12 md:items-center md:gap-12">
          <div data-reveal="stagger" className="flex flex-col gap-6 md:col-span-5">
            <div>
              <h3 className="font-display text-xl font-bold">
                What IFCM had to handle
              </h3>
              <p className="mt-2 max-w-[46ch] text-base leading-relaxed text-ink/75 text-pretty">
                Local and international participants register, often with
                their families. Payments arrive by bank transfer, often one
                person paying for several people. At the camp site, the team checks arrivals in where
                connectivity cannot be relied on.
              </p>
            </div>
            <div>
              <h3 className="font-display text-xl font-bold">What runs it now</h3>
              <p className="mt-2 max-w-[46ch] text-base leading-relaxed text-ink/75 text-pretty">
                {study.summary}
              </p>
            </div>
            <Link
              href={`/work/${study.slug}`}
              className="inline-flex min-h-11 w-fit items-center text-base font-semibold text-cobalt underline decoration-cobalt/30 underline-offset-[6px] outline-offset-4 transition-colors hover:decoration-cobalt"
            >
              Read the IFCM case study
            </Link>
          </div>

          <figure className="md:col-span-7">
            <Link
              href={`/work/${study.slug}`}
              tabIndex={-1}
              aria-hidden="true"
              data-scroll="scan"
              className="relative block overflow-hidden rounded-sm bg-ink shadow-[0_30px_60px_-40px_rgba(8,11,18,0.6)]"
            >
              <Image
                src={study.image}
                alt=""
                width={2880}
                height={1800}
                sizes="(min-width: 768px) 58vw, 100vw"
                className="aspect-[16/9] w-full object-cover object-top"
              />
              <span
                data-scan-line
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 hidden h-[3px] bg-cobalt shadow-[0_0_24px_4px_rgba(40,85,245,0.6)] motion-safe:block"
              />
            </Link>
            <figcaption className="mt-3 text-sm text-ink/60">
              {study.urlLabel}, the public registration website
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
