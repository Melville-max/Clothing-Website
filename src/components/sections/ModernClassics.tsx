import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { byIds } from "@/data/products";
import { scrollToTarget } from "@/lib/scroll";
import Button from "../Button";
import ProductCard from "../ProductCard";
import { Eyebrow, FadeUp, RevealText } from "../Reveal";

const colA = byIds(["oxford-shirt", "linen-shirt"]);
const colB = byIds(["essential-tee", "weekend-jean"]);

export default function ModernClassics() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      // Columns drift at different speeds — editorial depth
      gsap.fromTo(
        "[data-col-b]",
        { y: 0 },
        { y: -110, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } },
      );
      gsap.fromTo(
        "[data-mc-word]",
        { xPercent: 12 },
        { xPercent: -12, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <div id="shop">
      <section ref={root} className="relative overflow-hidden bg-oak-ivory pb-32 pt-28 text-oak-navy md:pb-48 md:pt-44">
        {/* oversized background word */}
        <div
          aria-hidden
          data-mc-word
          className="pointer-events-none absolute left-0 top-10 select-none whitespace-nowrap font-serif text-[22vw] font-light italic leading-none text-oak-beige/35 md:top-16"
        >
          Everyday essentials
        </div>

        <div className="relative mx-auto max-w-[1500px] px-5 md:px-10">
          <header className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <Eyebrow className="mb-6 text-oak-slate">Chapter II — Shirts, Tees &amp; Everyday</Eyebrow>
              <RevealText
                lines={["Modern", <em key="c" className="font-light italic text-oak-slate">Classics</em>]}
                className="font-serif text-[clamp(3.6rem,9vw,9rem)] font-light leading-[0.95] tracking-[-0.02em]"
              />
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <FadeUp>
                <p className="text-sm font-light leading-relaxed text-oak-navy/75 md:text-base">
                  Oxford shirts, heavyweight tees and washed linen — made from long-staple cotton and flax, garment-dyed in our palette, and designed to look better with every wear.
                </p>
                <div className="mt-8">
                  <Button variant="dark" onClick={() => scrollToTarget("#outerwear")}>
                    View Products
                  </Button>
                </div>
              </FadeUp>
            </div>
          </header>

          <div className="mt-24 grid gap-x-[7vw] gap-y-24 md:mt-36 lg:grid-cols-2">
            <div className="space-y-24 md:space-y-40">
              {colA.map((p, i) => (
                <ProductCard key={p.id} product={p} fromX={i % 2 ? 60 : -60} />
              ))}
            </div>
            <div data-col-b className="space-y-24 md:space-y-40 lg:mt-56">
              {colB.map((p, i) => (
                <ProductCard key={p.id} product={p} fromX={i % 2 ? -60 : 60} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
