import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IconArrowUpRight } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { caseStudies, getAdjacentCaseStudy, getCaseStudy } from "@/lib/work";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return {
    title: `${study.name} | Case Study`,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      title: `${study.name} | TecHBK case study`,
      description: study.summary,
      images: [study.image],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  const next = getAdjacentCaseStudy(study.slug, 1);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Work", item: `${site.url}/work` },
      {
        "@type": "ListItem",
        position: 2,
        name: study.name,
        item: `${site.url}/work/${study.slug}`,
      },
    ],
  };

  return (
    <article className="bg-paper text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header */}
      <header className="shell pt-32 pb-12 md:pt-40 md:pb-16">
        <nav aria-label="Breadcrumb">
          <Link
            href="/work"
            className="inline-flex min-h-11 items-center text-base font-semibold text-ink/60 outline-offset-4 transition-colors hover:text-cobalt"
          >
            ← All work
          </Link>
        </nav>
        <div className="mt-6 grid gap-8 md:grid-cols-12 md:items-end md:gap-10">
          <div className="md:col-span-8">
            <h1 className="display-crop font-display text-[clamp(2.75rem,6.5vw,6.5rem)] font-bold uppercase text-balance">
              {study.name}
            </h1>
            <p className="mt-4 text-lg text-ink/60">{study.industry}</p>
          </div>
          <div className="md:col-span-4">
            <p className="text-lg leading-relaxed text-ink/80 text-pretty">
              {study.summary}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button asChild>
                <a href={study.url} target="_blank" rel="noopener noreferrer">
                  Visit {study.urlLabel}
                  <IconArrowUpRight data-icon="inline-end" />
                </a>
              </Button>
              <Button asChild variant="outline" className="border-ink/20">
                <a href={site.emailHref}>Email us</a>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Lead image */}
      <figure className="shell">
        <div data-scroll="grow" className="overflow-hidden rounded-sm bg-ink">
          <Image
            src={study.image}
            alt={study.imageAlt}
            width={1440}
            height={900}
            priority
            className="aspect-[16/9] w-full object-cover object-top"
            sizes="(min-width: 1600px) 1520px, 100vw"
          />
        </div>
        <figcaption className="mt-3 text-sm text-ink/60">
          {study.urlLabel}
        </figcaption>
      </figure>

      {/* Body */}
      <div className="shell grid gap-14 py-20 md:grid-cols-12 md:gap-10 md:py-28">
        <div className="flex flex-col gap-16 md:col-span-7">
          <section aria-labelledby="cs-context">
            <h2
              id="cs-context"
              className="display-crop font-display text-[clamp(1.75rem,3vw,2.75rem)] font-bold uppercase"
            >
              The organisation
            </h2>
            <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-ink/80 text-pretty">
              {study.context}
            </p>
          </section>

          <section aria-labelledby="cs-features">
            <h2
              id="cs-features"
              className="display-crop font-display text-[clamp(1.75rem,3vw,2.75rem)] font-bold uppercase"
            >
              What it does
            </h2>
            <ul data-reveal="stagger" className="mt-6 flex max-w-[62ch] flex-col">
              {study.features.map((f) => (
                <li
                  key={f}
                  className="flex items-baseline gap-3 border-b border-ink/10 py-3.5 text-lg leading-relaxed text-ink/85"
                >
                  <span
                    aria-hidden="true"
                    className="inline-block size-1.5 shrink-0 -translate-y-0.5 bg-cobalt"
                  />
                  {f}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="flex flex-col gap-10 md:sticky md:top-28 md:col-span-4 md:col-start-9 md:self-start">
          <div>
            <h2 className="font-display text-xl font-bold">TecHBK scope</h2>
            <ul className="mt-3 flex flex-col gap-1.5">
              {study.scope.map((s) => (
                <li key={s} className="text-lg text-ink/80">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          {study.technology ? (
            <div>
              <h2 className="font-display text-xl font-bold">Technology</h2>
              <p className="mt-3 font-mono text-[0.9375rem] leading-relaxed text-ink/75">
                {study.technology.join(", ")}
              </p>
            </div>
          ) : null}
          <div>
            <h2 className="font-display text-xl font-bold">Relationship</h2>
            <p className="mt-3 text-lg leading-relaxed text-ink/80">
              {study.maintenance}
            </p>
          </div>
        </aside>
      </div>

      {/* Next project */}
      {next ? (
        <section aria-labelledby="next-project" className="bg-ink text-paper">
          <div className="shell grid gap-8 py-20 md:grid-cols-12 md:items-center md:gap-10 md:py-28">
            <div className="md:col-span-6">
              <p className="text-base font-semibold text-structure">Next project</p>
              <h2
                id="next-project"
                className="display-crop mt-4 font-display text-[clamp(2.25rem,5vw,4.5rem)] font-bold uppercase"
              >
                <Link
                  href={`/work/${next.slug}`}
                  className="outline-offset-4 transition-colors hover:text-structure"
                >
                  {next.name}
                </Link>
              </h2>
              <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-paper/75 text-pretty">
                {next.summary}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  className="bg-cobalt text-white hover:bg-paper hover:text-ink"
                >
                  <Link href={`/work/${next.slug}`}>Read the case study</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/30 bg-transparent text-paper hover:bg-white/10 hover:text-paper"
                >
                  <a href={site.emailHref}>
                    Email TecHBK
                    <IconArrowUpRight data-icon="inline-end" />
                  </a>
                </Button>
              </div>
            </div>
            <Link
              href={`/work/${next.slug}`}
              tabIndex={-1}
              aria-hidden="true"
              className="block overflow-hidden rounded-sm md:col-span-6"
            >
              <Image
                src={next.image}
                alt=""
                width={1440}
                height={900}
                sizes="(min-width: 768px) 48vw, 100vw"
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </Link>
          </div>
        </section>
      ) : null}
    </article>
  );
}
