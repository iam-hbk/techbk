"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconArrowUpRight, IconMenu2 } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { TechBKLogo } from "@/components/techbk-wordmark";
import { navItems, site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Plain top bar: logo, four direct links and one action. Over the ink
 * homepage opening it starts transparent and gains a solid ground once
 * the visitor scrolls.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const transparent = onHome && !scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 font-sans transition-[background-color,color,box-shadow] duration-300 motion-reduce:transition-none",
        transparent
          ? "bg-transparent text-paper"
          : onHome
            ? "bg-ink/90 text-paper shadow-[0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md"
            : "bg-paper/90 text-ink shadow-[0_1px_0_rgba(8,11,18,0.1)] backdrop-blur-md"
      )}
    >
      <div className="shell flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          rel="home"
          aria-label="TecHBK home"
          className="shrink-0 outline-offset-4"
        >
          <TechBKLogo className="h-8" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={cn(
                "text-[0.9375rem] font-medium outline-offset-4 transition-colors hover:text-cobalt",
                pathname === item.href && "text-cobalt"
              )}
            >
              {item.label}
            </Link>
          ))}
          <Button
            asChild
            size="sm"
            className={cn(
              "ml-2 h-10 px-5",
              onHome && "bg-cobalt text-white hover:bg-paper hover:text-ink"
            )}
          >
            <a href={site.emailHref}>
              Email us
              <IconArrowUpRight data-icon="inline-end" />
            </a>
          </Button>
        </nav>

        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open menu"
                className="text-current hover:bg-current/10 hover:text-current"
              >
                <IconMenu2 className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-sm">
              <SheetHeader>
                <SheetTitle className="text-left">
                  <TechBKLogo className="h-8" />
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col gap-1 px-4 pt-2">
                {[...navItems, { label: "Contact", href: "/contact" }].map(
                  (item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-12 items-center font-display text-2xl font-semibold tracking-tight outline-offset-4"
                    >
                      {item.label}
                    </Link>
                  )
                )}
              </nav>
              <div className="mt-6 flex flex-col gap-3 px-4 pb-6">
                <Button asChild>
                  <a href={site.emailHref}>
                    Email us
                    <IconArrowUpRight data-icon="inline-end" />
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                    WhatsApp {site.phone}
                  </a>
                </Button>
                <p className="pt-2 text-sm text-muted-foreground">
                  {site.availability}
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
