import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { FounderSection } from "@/components/home/founder-section";

export const metadata: Metadata = {
  title: "About",
  description:
    "TecHBK is a founder-led software development consultancy working with organisations in South Africa, the DRC and elsewhere.",
  alternates: { canonical: "/about" },
};

const workingPrinciples = [
  {
    title: "Remote or on-site",
    body: "We usually work remotely and join clients on-site when the project benefits from it. Our clients are in South Africa, the Democratic Republic of the Congo and elsewhere.",
  },
  {
    title: "Working software you can review",
    body: "You see working software early and often, not a reveal at the end. Decisions stay reversible for as long as possible.",
  },
  {
    title: "Decisions explained plainly",
    body: "Technical choices are explained in terms of what they mean for your organisation, your users and your budget.",
  },
  {
    title: "Support after launch",
    body: "Most of our client relationships continue after launch. We maintain, support and improve the software we build.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Founder-led and close to the work."
        description="TecHBK is a software development consultancy led by Heritier Kaumbu. We work with organisations in South Africa, the DRC and elsewhere on new and existing software."
      />

      <section aria-labelledby="what-we-do" className="bg-paper text-ink">
        <div className="shell grid gap-12 border-t border-ink/15 py-20 md:grid-cols-12 md:gap-10 md:py-28">
          <h2
            id="what-we-do"
            className="display-crop font-display text-[clamp(2rem,4vw,3.75rem)] font-bold uppercase md:col-span-5"
          >
            How we work with clients
          </h2>
          <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 md:col-span-7">
            {workingPrinciples.map((p) => (
              <li key={p.title}>
                <h3 className="font-display text-2xl font-bold tracking-tight">
                  {p.title}
                </h3>
                <p className="mt-3 text-lg leading-relaxed text-ink/75 text-pretty">
                  {p.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FounderSection />
    </>
  );
}
