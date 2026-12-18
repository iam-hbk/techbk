import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { caseStudies } from "@/lib/work";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Client-approved case studies covering websites, operational dashboards and software platforms built and maintained by TecHBK.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const [lead, ...rest] = caseStudies;

  return (
    <>
      <PageHeader
        title="Selected client work."
        description="These case studies are published with client approval. They cover websites, operational tools and software platforms used across several industries."
      />

      <div className="bg-paper pb-24 text-ink md:pb-32">
        <div className="shell">
          {/* Lead project at full width */}
          <article className="grid gap-8 border-t border-ink/15 pt-10 md:grid-cols-12 md:gap-10 md:pt-14">
            <Link
              href={`/work/${lead.slug}`}
              tabIndex={-1}
              aria-hidden="true"
              data-reveal="left"
              className="group block overflow-hidden rounded-sm bg-ink md:col-span-8"
            >
              <Image
                src={lead.image}
                alt=""
                width={2880}
                height={1800}
                priority
                sizes="(min-width: 768px) 64vw, 100vw"
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
              />
            </Link>
            <div data-reveal="right" className="md:col-span-4 md:pt-2">
              <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                <Link
                  href={`/work/${lead.slug}`}
                  className="outline-offset-4 transition-colors hover:text-cobalt"
                >
                  {lead.name}
                </Link>
              </h2>
              <p className="mt-2 text-base text-ink/60">{lead.industry}</p>
              <p className="mt-5 text-lg leading-relaxed text-ink/80 text-pretty">
                {lead.summary}
              </p>
              <p className="mt-5 text-[0.9375rem] leading-relaxed text-ink/60">
                {lead.scope.join(" · ")}
              </p>
            </div>
          </article>

          {/* The rest at one shared scale */}
          <ul data-reveal="stagger" className="mt-20 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 md:mt-28">
            {rest.map((study) => (
              <li key={study.slug}>
                <article>
                  <Link
                    href={`/work/${study.slug}`}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="group block overflow-hidden rounded-sm bg-ink"
                  >
                    <Image
                      src={study.image}
                      alt=""
                      width={1440}
                      height={900}
                      sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </Link>
                  <h2 className="mt-5 font-display text-2xl font-bold tracking-tight">
                    <Link
                      href={`/work/${study.slug}`}
                      className="outline-offset-4 transition-colors hover:text-cobalt"
                    >
                      {study.name}
                    </Link>
                  </h2>
                  <p className="mt-1 text-[0.9375rem] text-ink/60">
                    {study.industry}
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-ink/80 text-pretty">
                    {study.summary}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
