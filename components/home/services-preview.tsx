import { ChevronMorph } from "@/components/motion/chevron-morph";
import { FORWARD, LOGO } from "@/lib/chevron-poses";
import Link from "next/link";
import { services } from "@/lib/services";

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
            data-reveal="blur"
            className="display-crop font-display text-[clamp(2.25rem,4.6vw,4.5rem)] font-bold uppercase"
          >
            Five ways we help.
          </h2>
          <p className="mt-6 max-w-[34ch] text-lg leading-relaxed text-ink/70">
            Pick the one closest to what you need, or keep the same team from
            discovery through maintenance.
          </p>
          </div>
        </div>

        <div className="relative md:col-span-8">
        <ChevronMorph
          poses={[LOGO, FORWARD]}
          anchor="FORWARD"
          trigger="[data-services-list]"
          start="top 70%"
          end="bottom 55%"
          travel
          className="absolute top-6 -left-16 hidden aspect-[200/142] h-10 md:block"
        />
        <ul data-reveal="flip" data-services-list>
          {services.map((service) => (
            <li key={service.slug} className="isolate border-t border-ink/15 last:border-b">
              <Link
                href={`/services#${service.slug}`}
                className="group relative grid gap-3 overflow-hidden py-8 outline-offset-4 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-10 md:px-4 md:py-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 origin-left scale-x-0 bg-cobalt transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 motion-reduce:transition-none"
                />
                <h3 className="font-display text-2xl font-bold tracking-tight transition-colors duration-300 group-hover:text-paper md:text-3xl">
                  {service.title}
                </h3>
                <div>
                  <p className="text-lg leading-relaxed text-ink/80 transition-colors duration-300 group-hover:text-paper/90">
                    {service.preview}
                  </p>
                  <p className="mt-3 text-[0.9375rem] text-ink/55 transition-colors duration-300 group-hover:text-paper/70">
                    {service.highlights.join(" · ")}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        </div>
      </div>
    </section>
  );
}
