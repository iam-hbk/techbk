import Link from "next/link";
import { services } from "@/lib/services";
import { SplitWords } from "@/components/motion/split-words";

/**
 * Services. The heading stays outside the list; each service is one
 * readable row that links to its full detail on /services.
 */
export function ServicesPreview() {
  return (
    <section
      aria-labelledby="services-heading"
      className="border-t border-ink/10 bg-paper py-24 text-ink md:py-32"
    >
      <div className="shell grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
          <h2
            id="services-heading"
            data-reveal="words"
            className="display-crop font-display text-[clamp(2.25rem,4.6vw,4.5rem)] font-bold uppercase"
          >
            <SplitWords text="Five ways we help." />
          </h2>
          <p className="mt-6 max-w-[34ch] text-lg leading-relaxed text-ink/70">
            Pick the one closest to what you need, or keep the same team from
            discovery through maintenance.
          </p>
          </div>
        </div>

        <ul data-reveal="stagger" className="md:col-span-8">
          {services.map((service) => (
            <li key={service.slug} className="border-t border-ink/15 last:border-b">
              <Link
                href={`/services#${service.slug}`}
                className="group grid gap-3 py-8 outline-offset-4 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-10 md:py-10"
              >
                <h3 className="font-display text-2xl font-bold tracking-tight transition-colors group-hover:text-cobalt md:text-3xl">
                  {service.title}
                </h3>
                <div>
                  <p className="text-lg leading-relaxed text-ink/80">
                    {service.preview}
                  </p>
                  <p className="mt-3 text-[0.9375rem] text-ink/55">
                    {service.highlights.join(" · ")}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
