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
    // Entrance, timed to land as the route curtain lifts: the film
    // settles, then each headline line rises out of its own mask.
    const intro = gsap.timeline({ delay: 0.45 });
    intro
      .from("[data-hero-media]", {
        scale: 1.12,
        opacity: 0,
        duration: 1.6,
        ease: "expo.out",
      })
      .from(
        "[data-hero-line]",
        {
          yPercent: 110,
          rotate: 3,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.11,
        },
        0.15
      )
      .from(
        "[data-hero-foot] > *",
        { y: 30, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.1 },
        0.55
      );

    // Laptop and up: the opening is held while the next section rises
    // over it like a sheet. The camera pushes into the film and the
    // words drift back.
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const out = gsap.timeline({
        scrollTrigger: {
          trigger: scope,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });
      out
        .to(
          "[data-hero-media] img, [data-hero-media] video",
          { scale: 1.22, ease: "none" },
          0
        )
        .to("[data-hero-shade]", { opacity: 0.75, ease: "none" }, 0)
        .to(
          "[data-hero-copy]",
          { yPercent: -18, scale: 0.92, opacity: 0, ease: "none" },
          0
        );
    });
  });

  return (
    <section
      ref={ref}
      aria-labelledby="hero-heading"
      className="relative isolate z-0 flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper md:sticky md:top-0"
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
        <div data-hero-shade className="absolute inset-0 bg-ink opacity-0" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink to-transparent md:inset-y-0 md:left-0 md:h-auto md:w-3/4 md:bg-gradient-to-r md:from-ink md:via-ink/70" />
      </div>

      <div
        data-hero-copy
        className="shell flex flex-1 origin-bottom-left flex-col justify-end pt-28 pb-10 md:pb-14"
      >
        <h1
          id="hero-heading"
          className="display-crop font-display text-[clamp(2.6rem,9.6vw,4rem)] font-bold uppercase md:text-[clamp(4rem,6.1vw,7.25rem)]"
        >
          <span className="block overflow-hidden pb-[0.06em]">
            <span data-hero-line className="block origin-bottom-left">
              Software,
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <span data-hero-line className="block origin-bottom-left text-structure">
              built for the way
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <span data-hero-line className="block origin-bottom-left text-structure">
              your organisation works.
            </span>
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
