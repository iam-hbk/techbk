"use client";

import { gsap } from "@/components/lenis-provider";
import { useGsapScene } from "@/hooks/use-gsap";
import { cn } from "@/lib/utils";

/**
 * The TecHBK mark is four capsules: two make the "<", two the ">".
 * ChevronMorph draws those four capsules and, as the visitor scrolls,
 * moves them from one arrangement (a "pose") to the next, so the logo
 * itself turns into a check mark, arrows or a pointer where the section
 * means one. Units are the logo's own (200 by 142).
 *
 * Under reduced motion, or before scripts run, the last pose is drawn.
 */

import { type Pose, T } from "@/lib/chevron-poses";

const at = (pose: Pose, wu: number) => (typeof pose === "function" ? pose(wu) : pose);

type Props = {
  poses: Pose[];
  className?: string;
  /** Element that drives the scroll; a selector, or the parent section. */
  trigger?: string;
  start?: string;
  end?: string;
  /** Also slide the drawing down its parent while it morphs. */
  travel?: boolean;
  /** Spread the drawing across its box instead of fitting the mark. */
  wide?: boolean;
  /** Pose name for the travelling chevrons to take on this spot. */
  anchor?: string;
};

export function ChevronMorph({
  poses,
  className,
  trigger,
  start = "top 85%",
  end = "top 35%",
  travel = false,
  wide = false,
  anchor,
}: Props) {
  const last = at(poses[poses.length - 1], 200);

  const ref = useGsapScene<HTMLDivElement>((_ctx, scope) => {
    const svg = scope.querySelector("svg");
    if (!svg) return;
    const width = () =>
      wide ? (142 * scope.clientWidth) / Math.max(scope.clientHeight, 1) : 200;
    const fit = () => svg.setAttribute("viewBox", `0 0 ${width()} 142`);
    fit();

    const groups = gsap.utils.toArray<SVGGElement>("[data-cap]", scope);
    const rects = groups.map((g) => g.querySelector("rect")!);

    // Tween plain numbers and write the SVG attributes ourselves, so each
    // capsule turns about its own centre.
    const state = at(poses[0], width()).map((c) => ({ ...c, o: c.o ?? 1 }));
    const draw = (i: number) => {
      const c = state[i];
      groups[i].setAttribute("transform", `translate(${c.x} ${c.y}) rotate(${c.a})`);
      groups[i].setAttribute("opacity", String(c.o));
      rects[i].setAttribute("width", String(c.l + T));
      rects[i].setAttribute("x", String(-(c.l + T) / 2));
    };
    state.forEach((_, i) => draw(i));

    const tl = gsap.timeline({
      defaults: { ease: "power3.inOut", duration: 1 },
      scrollTrigger: {
        // Resolve here: selectors inside a gsap.context only search the scope.
        trigger: (trigger && document.querySelector(trigger)) || scope.closest("section") || scope,
        start,
        end,
        scrub: 0.8,
        invalidateOnRefresh: true,
        onRefresh: fit,
      },
    });

    poses.slice(1).forEach((pose, step) => {
      state.forEach((c, i) => {
        tl.to(
          c,
          {
            x: () => at(pose, width())[i].x,
            y: () => at(pose, width())[i].y,
            a: () => at(pose, width())[i].a,
            l: () => at(pose, width())[i].l,
            o: () => at(pose, width())[i].o ?? 1,
            onUpdate: () => draw(i),
          },
          step + i * 0.06
        );
      });
    });

    if (travel) {
      const parent = scope.parentElement!;
      tl.fromTo(
        scope,
        { y: 0 },
        {
          y: () => parent.offsetHeight - scope.offsetHeight,
          ease: "none",
          duration: Math.max(poses.length - 1, 1) * 3,
        },
        0
      );
    }
  });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-chev-anchor={anchor}
      data-chev-wide={wide && anchor ? "" : undefined}
      className={cn("pointer-events-none", className)}
    >
      <svg
        viewBox="0 0 200 142"
        overflow="visible"
        preserveAspectRatio="xMidYMid meet"
        className="block h-full w-full text-cobalt"
      >
        {last.map((c, i) => (
          <g
            key={i}
            data-cap
            transform={`translate(${c.x} ${c.y}) rotate(${c.a})`}
            opacity={c.o ?? 1}
          >
            <rect
              x={-(c.l + T) / 2}
              y={-T / 2}
              width={c.l + T}
              height={T}
              rx={T / 2}
              fill="currentColor"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
