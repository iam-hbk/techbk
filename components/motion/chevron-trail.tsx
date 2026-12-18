"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/components/lenis-provider";
import {
  CHECK,
  FORWARD,
  LOGO,
  RISE,
  SCATTER,
  T,
  logoIn,
  split,
  type Cap,
  type Pose,
} from "@/lib/chevron-poses";

/**
 * One set of TecHBK chevrons for the whole homepage. On a laptop with
 * motion allowed, the four capsules of the mark are drawn once, in a
 * layer fixed over the page. They start as the opening's brackets and,
 * as each section scrolls in, fly from where they are to that section's
 * spot ([data-chev-anchor]) and take its shape: a check mark, arrows, a
 * pointer. While a section is in view they stay on its spot and move
 * with it. The sections' own drawings stand in for this on phones and
 * under reduced motion.
 */

const POSES: Record<string, Pose> = { LOGO, CHECK, RISE, FORWARD, SCATTER, split, logoIn };

type Px = { x: number; y: number; a: number; l: number; t: number; o: number };

const visible = (r: DOMRect) => r.width > 0 && r.height > 0;

/** The four capsules, in pixels, drawn into the box of an anchor. */
function placeIn(el: HTMLElement): Px[] | null {
  const r = el.getBoundingClientRect();
  if (!visible(r)) return null;
  const k = r.height / 142;
  const wide = el.dataset.chevWide !== undefined;
  const wu = wide ? r.width / k : 200;
  const ox = wide ? r.left : r.left + (r.width - 200 * k) / 2;
  const pose = POSES[el.dataset.chevAnchor ?? "LOGO"] ?? LOGO;
  const caps: Cap[] = typeof pose === "function" ? pose(wu) : pose;
  return caps.map((c) => ({
    x: ox + c.x * k,
    y: r.top + c.y * k,
    a: c.a,
    l: c.l * k,
    t: T * k,
    o: c.o ?? 1,
  }));
}

/** The opening's two brackets, wherever their own animation has them. */
function placeBrackets(left: HTMLElement, right: HTMLElement): Px[] | null {
  const L = left.getBoundingClientRect();
  const R = right.getBoundingClientRect();
  if (!visible(L) || !visible(R)) return null;
  const kl = L.height / 142;
  const kr = R.height / 142;
  const ol = parseFloat(getComputedStyle(left).opacity || "1");
  const or = parseFloat(getComputedStyle(right).opacity || "1");
  return LOGO.map((c, i) =>
    i < 2
      ? { x: L.left + c.x * kl, y: L.top + c.y * kl, a: c.a, l: c.l * kl, t: T * kl, o: (c.o ?? 1) * ol }
      : { x: R.left + (c.x - 100) * kr, y: R.top + c.y * kr, a: c.a, l: c.l * kr, t: T * kr, o: (c.o ?? 1) * or }
  );
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Keep the shape on screen. If its spot is above or below the window,
 * the shape waits at that edge and rides in with the page, so the
 * chevrons never leave the visitor's view on the homepage.
 */
function keepInView(caps: Px[]): Px[] {
  const top = 84; // below the fixed header
  const bottom = window.innerHeight - 28;
  const left = 20;
  const right = window.innerWidth - 20;
  let y0 = Infinity, y1 = -Infinity, x0 = Infinity, x1 = -Infinity;
  for (const c of caps) {
    const r = (c.l + c.t) / 2;
    y0 = Math.min(y0, c.y - r);
    y1 = Math.max(y1, c.y + r);
    x0 = Math.min(x0, c.x - r);
    x1 = Math.max(x1, c.x + r);
  }
  let dy = 0;
  if (y0 < top) dy = top - y0;
  else if (y1 > bottom) dy = bottom - y1;
  let dx = 0;
  if (x0 < left) dx = left - x0;
  else if (x1 > right) dx = right - x1;
  if (!dx && !dy) return caps;
  return caps.map((c) => ({ ...c, x: c.x + dx, y: c.y + dy }));
}
const ease = gsap.parseEase("power3.inOut");
const clamp = gsap.utils.clamp(0, 1);

export function ChevronTrail() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const wide = window.matchMedia("(min-width: 768px)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const groups = Array.from(svg.querySelectorAll<SVGGElement>("g"));
    const rects = groups.map((g) => g.querySelector("rect")!);
    const root = document.documentElement;
    let on = false;

    const draw = (caps: Px[]) => {
      caps.forEach((c, i) => {
        groups[i].setAttribute("transform", `translate(${c.x} ${c.y}) rotate(${c.a})`);
        groups[i].setAttribute("opacity", String(Math.max(0, Math.min(1, c.o))));
        rects[i].setAttribute("width", String(c.l + c.t));
        rects[i].setAttribute("height", String(c.t));
        rects[i].setAttribute("x", String(-(c.l + c.t) / 2));
        rects[i].setAttribute("y", String(-c.t / 2));
        rects[i].setAttribute("rx", String(c.t / 2));
      });
    };

    // What is drawn eases toward where the shape should be, frame by
    // frame, so a change of target never shows as a jump.
    let cur: Px[] | null = null;
    let last = performance.now();
    const follow = (goal: Px[]) => {
      const target = keepInView(goal);
      const now = performance.now();
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      if (!cur) {
        cur = target.map((c) => ({ ...c }));
      } else {
        const k = 1 - Math.exp(-dt * 16);
        cur = cur.map((c, i) => {
          const g = target[i];
          return {
            x: mix(c.x, g.x, k),
            y: mix(c.y, g.y, k),
            a: mix(c.a, g.a, k),
            l: mix(c.l, g.l, k),
            t: mix(c.t, g.t, k),
            o: mix(c.o, g.o, k),
          };
        });
      }
      draw(cur);
    };

    const tick = () => {
      const left = document.querySelector<HTMLElement>("[data-bracket='left']");
      const right = document.querySelector<HTMLElement>("[data-bracket='right']");
      const anchors = Array.from(document.querySelectorAll<HTMLElement>("[data-chev-anchor]"));
      const vh = window.innerHeight;

      // Stops in page order: the brackets, then each anchor in view of layout.
      const stops: { el: HTMLElement | null; place: () => Px[] | null }[] = [];
      if (left && right) stops.push({ el: null, place: () => placeBrackets(left, right) });
      anchors.forEach((el) => {
        if (visible(el.getBoundingClientRect())) stops.push({ el, place: () => placeIn(el) });
      });
      if (!stops.length) return;

      // Find the latest stop that has started to arrive. Each flight runs
      // from the moment its spot enters at the bottom of the screen until
      // the spot reaches the middle.
      let j = 0;
      let t = 1;
      for (let i = 1; i < stops.length; i++) {
        const r = stops[i].el!.getBoundingClientRect();
        // Leave a little before the spot comes into view and land while
        // it is still in the lower half, so the shape is there first.
        const from = vh * 1.1;
        const settle = vh * 0.62 - r.height / 2;
        const p = clamp((from - r.top) / Math.max(from - settle, 1));
        if (p > 0) {
          j = i;
          t = p;
        }
      }

      const to = stops[j].place();
      if (!to) return;
      if (j === 0 || t >= 1) {
        follow(to);
        return;
      }
      const from = stops[j - 1].place() ?? to;
      const caps = to.map((b, i) => {
        const a = from[i];
        // Each capsule leaves a beat after the one before it, swings out
        // on a curve and turns over on the way.
        const local = ease(clamp((t - i * 0.05) / 0.85));
        const arc = Math.sin(Math.PI * local);
        const dir = i % 2 === 0 ? 1 : -1;
        return {
          x: mix(a.x, b.x, local) + arc * dir * 40,
          y: mix(a.y, b.y, local) - arc * 20,
          a: mix(a.a, b.a, local) + arc * dir * 90,
          l: mix(a.l, b.l, local) * (1 - 0.25 * arc),
          t: mix(a.t, b.t, local),
          o: mix(a.o, b.o, local),
        };
      });
      follow(caps);
    };

    const start = () => {
      if (on) return;
      on = true;
      root.classList.add("chev-trail");
      svg.style.display = "block";
      gsap.ticker.add(tick);
    };
    const stop = () => {
      if (!on) return;
      on = false;
      root.classList.remove("chev-trail");
      svg.style.display = "none";
      gsap.ticker.remove(tick);
    };
    const sync = () => (wide.matches && !calm.matches ? start() : stop());

    sync();
    wide.addEventListener("change", sync);
    calm.addEventListener("change", sync);
    return () => {
      wide.removeEventListener("change", sync);
      calm.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full text-cobalt"
      style={{ display: "none" }}
    >
      {LOGO.map((_, i) => (
        <g key={i}>
          <rect fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}
