import Image from "next/image";
import Link from "next/link";
import { caseStudies } from "@/lib/work";

/**
 * Work index. Every client-approved project, browsable by picture or by
 * name. The scale drops here after the full-bleed piece above.
 */
export function SelectedWork() {
  return (
    <section
      aria-labelledby="work-heading"
      className="bg-ink py-24 text-paper md:py-32"
    >
      <div className="shell">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2
            id="work-heading"
            className="display-crop font-display text-[clamp(2.25rem,5vw,4.75rem)] font-bold uppercase md:col-span-8"
          >
            Work our clients use.
          </h2>
          <p className="max-w-[44ch] text-lg leading-relaxed text-paper/70 md:col-span-4">
            {caseStudies.length} projects, each published with the client’s
            approval.
          </p>
        </div>

        <ul className="mt-14 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3 md:mt-20">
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
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                  />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-lg font-bold leading-snug transition-colors group-hover:text-structure">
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
    </section>
  );
}
