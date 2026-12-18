"use client";

import Image from "next/image";
import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";

import { gsap } from "@/components/lenis-provider";
import { Button } from "@/components/ui/button";
import { useGsapScene } from "@/hooks/use-gsap";
import { site } from "@/lib/site";

const heroVideo =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4";
const heroPoster = "/assets/hero-poster.jpg";

/**
 * Opening. The offer at poster scale on ink, the brand film kept to the
 * open side so the words sit on clean ground, and the next step beside
 * the last line.
 */
export function HeroSection() {
  const ref = useGsapScene<HTMLElement>((_ctx, scope) => {
    gsap.from("[data-hero-line]", {
      yPercent: 24,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.08,
      delay: 0.1,
    });
    gsap.from("[data-hero-foot]", {
      y: 16,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      delay: 0.45,
    });
    gsap.to("[data-hero-media]", {
      yPercent: 8,
      ease: "none",
      scrollTrigger: {
        trigger: scope,
        start: "top top",
        end: "bottom top",
        scrub: 0.6,
      },
    });
  });

  return (
    <section
      ref={ref}
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper"
    >
      <div
        data-hero-media
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[62svh] md:inset-y-0 md:left-[34%] md:h-auto"
      >
        <Image
          src={heroPoster}
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 66vw, 100vw"
          className="object-cover object-[60%_40%]"
        />
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={heroPoster}
          className="absolute inset-0 h-full w-full object-cover object-[60%_40%] motion-reduce:hidden"
          src={heroVideo}
        />
        <div className="absolute inset-0 bg-ink/35" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink to-transparent md:inset-y-0 md:left-0 md:h-auto md:w-3/4 md:bg-gradient-to-r md:from-ink md:via-ink/70" />
      </div>

      <div className="shell flex flex-1 flex-col justify-end pt-28 pb-10 md:pb-14">
        <h1
          id="hero-heading"
          className="display-crop font-display text-[clamp(2.6rem,9.6vw,4rem)] font-bold uppercase md:text-[clamp(4rem,6.1vw,7.25rem)]"
        >
          <span data-hero-line className="block">
            Software,
          </span>
          <span data-hero-line className="block text-structure">
            built for the way
          </span>
          <span data-hero-line className="block text-structure">
            your organisation works.
          </span>
        </h1>

        <div
          data-hero-foot
          className="mt-10 grid gap-8 md:mt-14 md:grid-cols-[minmax(0,1fr)_auto] md:items-end"
        >
          <p className="max-w-[38ch] text-lg leading-relaxed text-paper/85 md:text-xl">
            We design, build and maintain websites, platforms and internal
            tools. Based in South Africa and the DRC, we work with clients
            wherever they are.
          </p>
          <div className="flex flex-wrap items-center gap-3">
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
      </div>
    </section>
  );
}
