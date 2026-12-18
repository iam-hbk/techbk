import type { Metadata } from "next";
import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Software discovery, product design, development, infrastructure and long-term maintenance from TecHBK.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Choose the help you need."
        description="Some clients need a product built from scratch. Others need an audit, a redesign, a reliable release process or continued maintenance. We can take on a focused brief or stay with the project longer."
      >
        <nav aria-label="Services on this page">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {services.map((service) => (
              <li key={service.slug}>
                <a
                  href={`#${service.slug}`}
                  className="text-base font-semibold text-cobalt underline decoration-cobalt/30 underline-offset-[6px] outline-offset-4 transition-colors hover:decoration-cobalt"
                >
                  {service.compactTitle}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <div className="bg-paper text-ink">
        <ul className="shell">
          {services.map((service) => (
            <li
              key={service.slug}
              id={service.slug}
              className="scroll-mt-20 border-t border-ink/15 py-14 md:py-20"
            >
              <div className="grid gap-8 md:grid-cols-12 md:gap-10">
                <div className="md:col-span-5">
                  <h2 className="display-crop font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold uppercase">
                    {service.title}
                  </h2>
                  <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-ink/75 text-pretty">
                    {service.summary}
                  </p>
                </div>
                <div data-reveal="right" className="md:col-span-6 md:col-start-7">
                  <h3 className="text-base font-semibold text-ink/60">
                    What this can include
                  </h3>
                  <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-baseline gap-3 border-b border-ink/10 py-3 text-lg text-ink/90"
                      >
                        <span
                          aria-hidden="true"
                          className="inline-block size-1.5 shrink-0 -translate-y-0.5 bg-cobalt"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <section
          aria-labelledby="services-cta"
          className="bg-navy py-24 text-paper md:py-32"
        >
          <div className="shell grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <h2
                id="services-cta"
                className="display-crop font-display text-[clamp(2.25rem,5vw,4.5rem)] font-bold uppercase"
              >
                Not sure where to start?
              </h2>
              <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-paper/80">
                Describe what you have and what needs to change. We will help
                you choose a sensible first step.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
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
        </section>
      </div>
    </>
  );
}
