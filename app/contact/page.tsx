import type { Metadata } from "next";
import { IconBrandWhatsapp, IconMail } from "@tabler/icons-react";
import { PageHeader } from "@/components/page-header";
import { ContactForm } from "@/components/contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with TecHBK. Email info@techbk.dev or WhatsApp +27 64 244 8112. Available for remote and on-site work.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Tell us what needs work."
        description="Tell us what you are planning or what is not working. We reply by email and help you find a sensible starting point."
      />

      <div className="bg-paper text-ink">
        <div className="shell grid gap-16 border-t border-ink/15 py-16 md:grid-cols-12 md:gap-10 md:py-24">
          <aside className="flex flex-col gap-12 md:col-span-5">
            <div>
              <h2 className="font-display text-xl font-bold">Write to us directly</h2>
              <ul className="mt-4 flex flex-col gap-2">
                <li>
                  <a
                    href={site.emailHref}
                    className="inline-flex min-h-12 items-center gap-3 font-display text-2xl font-bold tracking-tight outline-offset-4 transition-colors hover:text-cobalt sm:text-3xl"
                  >
                    <IconMail className="size-7 shrink-0 text-cobalt" aria-hidden="true" />
                    {site.email}
                  </a>
                </li>
                <li>
                  <a
                    href={site.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center gap-3 font-display text-2xl font-bold tracking-tight outline-offset-4 transition-colors hover:text-cobalt sm:text-3xl"
                  >
                    <IconBrandWhatsapp
                      className="size-7 shrink-0 text-cobalt"
                      aria-hidden="true"
                    />
                    {site.phone}
                  </a>
                </li>
              </ul>
              <p className="mt-6 text-lg leading-relaxed text-ink/75">
                {site.availability}. We work remotely and on-site in South
                Africa, the DRC and worldwide.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold">What happens next</h2>
              <ol className="mt-4 flex list-decimal flex-col gap-2 pl-5 text-lg leading-relaxed text-ink/80 marker:font-semibold marker:text-cobalt">
                <li>We read your message and reply by email.</li>
                <li>We ask a few questions about the situation.</li>
                <li>We suggest a practical first step.</li>
              </ol>
            </div>
          </aside>

          <div className="md:col-span-6 md:col-start-7">
            <h2 className="font-display text-xl font-bold">Or write it down here</h2>
            <p className="mt-3 mb-8 max-w-[46ch] text-lg leading-relaxed text-ink/75">
              This form opens your email client with the message pre-filled.
              Nothing is stored on this website.
            </p>
            <ContactForm />
          </div>
        </div>
      </div>
    </>
  );
}
