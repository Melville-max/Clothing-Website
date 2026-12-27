import { useLayoutEffect, useRef } from "react";
import { animateProductCard, gsap, prefersReducedMotion } from "@/lib/gsap";
import { byIds } from "@/data/products";
import { scrollToTarget } from "@/lib/scroll";
import Button from "../Button";
import ProductCard from "../ProductCard";
import { Eyebrow } from "../Reveal";

const items = byIds(["merino-crew", "cashmere-turtleneck", "tailored-trouser", "unstructured-blazer", "sand-linen-suit"]);

/**
 * New Season — on desktop the section pins and the scroll drives a horizontal
 * track; each product emerges as it crosses the viewport (containerAnimation).
 * On mobile it becomes a simple vertical sequence of staggered reveals.
 */
export default function NewSeason() {
  const wrap = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !section.current || !track.current) return;
    const mm = gsap.matchMedia();
    mm.add({ desktop: "(min-width: 1024px)", mobile: "(max-width: 1023px)" }, (ctx) => {
      const desktop = !!ctx.conditions?.desktop;
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", track.current);

      if (desktop) {
        const dist = () => Math.max(0, track.current!.scrollWidth - window.innerWidth);
        const st = {
          trigger: section.current,
          start: "top top",
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        };
        const tween = gsap.to(track.current, { x: () => -dist(), ease: "none", scrollTrigger: st });
        cards.forEach((c) => animateProductCard(c, { containerAnimation: tween }));

        gsap.to("[data-ns-progress]", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { ...st, scrub: true, pin: false },
        });
        // oversized word drifts slower than the track — horizontal parallax
        gsap.to("[data-ns-word]", {
          x: () => dist() * 0.55,
          ease: "none",
          scrollTrigger: { ...st, scrub: true, pin: false },
        });
      } else {
        cards.forEach((c, i) => animateProductCard(c, { fromX: i % 2 ? 40 : -40 }));
      }
    }, wrap.current!);
    return () => mm.revert();
  }, []);

  return (
    <div id="new-season" ref={wrap}>
      <section ref={section} className="relative overflow-hidden bg-oak-slate text-oak-ivory lg:h-screen">
        <div
          aria-hidden
          data-ns-word
          className="pointer-events-none absolute -left-[4vw] top-1/2 hidden -translate-y-1/2 select-none whitespace-nowrap font-serif text-[30vw] font-light italic leading-none text-oak-dark/45 lg:block"
        >
          New Season
        </div>

        <div
          ref={track}
          className="relative flex flex-col gap-24 px-5 py-28 will-change-transform lg:h-screen lg:flex-row lg:items-center lg:gap-[6vw] lg:px-0 lg:py-0"
        >
          {/* Intro panel */}
          <div className="flex shrink-0 flex-col justify-center lg:w-screen lg:px-10">
            <div className="max-w-2xl lg:pl-4">
              <Eyebrow className="mb-6 text-oak-beige">Chapter IV — Autumn / Winter</Eyebrow>
              <h2 className="font-serif text-[clamp(3.6rem,9vw,9rem)] font-light leading-[0.95] tracking-[-0.02em]">
                New
                <br />
                <em className="font-light text-oak-beige">Season</em>
              </h2>
              <p className="mt-8 max-w-sm text-sm font-light leading-relaxed text-oak-ivory/85 md:text-base">
                Fine knitwear, tailored trousers and softly structured layers — the new arrivals, in muted sage, warm beige and slate.
              </p>
              <p className="mt-10 hidden items-center gap-4 text-[0.66rem] uppercase tracking-[0.3em] text-oak-ivory/70 lg:flex">
                Keep scrolling
                <span className="block h-px w-14 bg-oak-ivory/40" />
              </p>
            </div>
          </div>

          {items.map((p) => (
            <div key={p.id} className="shrink-0 lg:w-[max(280px,36vh)] lg:self-center">
              <ProductCard product={p} tone="dark" selfAnimate={false} eager compact />
            </div>
          ))}

          {/* Closing panel */}
          <div className="flex shrink-0 flex-col justify-center pb-4 lg:w-[55vw] lg:pl-[5vw] lg:pr-[10vw]">
            <p className="font-serif text-4xl font-light leading-tight md:text-5xl">
              More to <em className="text-oak-beige">discover</em>
              <br />
              in the full wardrobe.
            </p>
            <div className="mt-8">
              <Button onClick={() => scrollToTarget("#about")}>Discover More</Button>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-8 hidden px-10 lg:block">
          <div className="h-px w-full bg-oak-ivory/20">
            <div data-ns-progress className="h-px origin-left scale-x-0 bg-oak-beige" />
          </div>
        </div>
      </section>
    </div>
  );
}
