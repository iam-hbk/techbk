import Image from "next/image";
import Link from "next/link";
import { ChevronMorph } from "@/components/motion/chevron-morph";
import { LOGO, RISE } from "@/lib/chevron-poses";
import { getCaseStudy } from "@/lib/work";

/**
 * Delivery. One finished piece carried to both edges, with the caption
 * inset so the work stays the subject.
 */
export function DeliverySection() {
  const study = getCaseStudy("orah-energy");
  if (!study) return null;

  return (
    <section aria-labelledby="delivery-heading" className="bg-ink text-paper">
      <Link
        href={`/work/${study.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        data-scroll="grow"
        className="block overflow-hidden"
      >
        <Image
          src={study.image}
          alt=""
          width={2938}
          height={1836}
          sizes="100vw"
          className="aspect-[4/3] w-full object-cover object-top md:aspect-[21/10]"
        />
      </Link>
      <div className="shell grid gap-6 py-14 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4 md:col-start-2">
        <h2
          id="delivery-heading"
          className="font-display text-3xl font-bold uppercase tracking-tight md:text-4xl"
        >
          <Link
            href={`/work/${study.slug}`}
            className="outline-offset-4 transition-colors hover:text-structure"
          >
            {study.name}
          </Link>
        </h2>
        <ChevronMorph
          poses={[LOGO, RISE]}
          anchor="RISE"
          start="top 85%"
          end="top 45%"
          className="mt-8 hidden aspect-[200/142] h-14 md:block"
        />
        </div>
        <div data-reveal="up" className="md:col-span-6">
          <p className="max-w-[52ch] text-lg leading-relaxed text-paper/85 text-pretty">
            The website above is the public side of one system. Behind it,
            Orah Energy takes customer applications online, tracks meter
            installations from audit to go-live and gives technicians forms in
            the field. We maintain all of it.
          </p>
          <Link
            href={`/work/${study.slug}`}
            className="mt-6 inline-flex min-h-11 items-center text-base font-semibold text-paper underline decoration-paper/30 underline-offset-[6px] outline-offset-4 transition-colors hover:decoration-paper"
          >
            Read the Orah Energy case study
          </Link>
        </div>
      </div>
    </section>
  );
}
