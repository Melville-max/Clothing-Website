import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { IMAGES, pxSet, pxw } from "@/data/products";
import { scrollToTarget } from "@/lib/scroll";
import Button from "../Button";
import { Lines } from "../Reveal";

/**
 * The Essential Collection — a pinned, scroll-scrubbed image reveal.
 * A small framed photograph expands to full-bleed while it de-zooms,
 * the title splits apart, and supporting copy resolves at the end.
 */
export default function EssentialCollection() {
  const wrap = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !section.current) return;
    const mm = gsap.matchMedia();
    mm.add(
      { desktop: "(min-width: 1024px)", mobile: "(max-width: 1023px)" },
      (ctx) => {
        const desktop = !!ctx.conditions?.desktop;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: desktop
            ? { trigger: section.current, start: "top top", end: "+=160%", pin: true, scrub: 1, anticipatePin: 1 }
            : { trigger: section.current, start: "top 75%", end: "bottom 70%", scrub: 0.8 },
        });
        tl.fromTo(
          "[data-ess-clip]",
          { clipPath: desktop ? "inset(20% 33% 20% 33%)" : "inset(12% 12% 12% 12%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1 },
          0,
        )
          .fromTo("[data-ess-img]", { scale: 1.55 }, { scale: 1.02, duration: 1 }, 0)
          .fromTo("[data-ess-dim]", { opacity: 0.1 }, { opacity: 0.55, duration: 1 }, 0)
          .fromTo("[data-ess-a]", { xPercent: 0 }, { xPercent: desktop ? -14 : -4, duration: 1 }, 0)
          .fromTo("[data-ess-b]", { xPercent: 0 }, { xPercent: desktop ? 14 : 4, duration: 1 }, 0)
          .fromTo("[data-ess-label]", { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.3 }, 0)
          .fromTo(
            "[data-ess-copy]",
            { autoAlpha: 0, y: 40 },
            { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.45, ease: "power2.out" },
            0.8,
          );
      },
      wrap.current!,
    );
    return () => mm.revert();
  }, []);

  const id = IMAGES.essential;
  return (
    <div id="collections" ref={wrap}>
      <section ref={section} className="relative flex h-[100svh] min-h-[640px] items-center justify-center overflow-hidden bg-oak-navy">
        <p
          data-ess-label
          className="absolute left-5 top-28 text-[0.68rem] font-medium uppercase tracking-[0.34em] text-oak-beige md:left-10"
        >
          Chapter I
        </p>

        <div data-ess-clip className="absolute inset-0 overflow-hidden">
          <img
            data-ess-img
            src={pxw(id, 1920)}
            srcSet={pxSet(id)}
            sizes="100vw"
            loading="lazy"
            decoding="async"
            alt="Two models in considered, neutral OAKORY tailoring in a quiet studio"
            className="h-full w-full object-cover object-[50%_30%]"
          />
          <div data-ess-dim className="absolute inset-0 bg-oak-navy opacity-50" />
        </div>

        <div className="relative z-10 px-5 text-center text-oak-ivory">
          <h2 className="font-serif text-[clamp(3.2rem,10vw,10rem)] font-light leading-[0.92] tracking-[-0.02em]">
            <span data-ess-a className="block">
              <Lines lines={["The Essential"]} lineClass="" />
            </span>
            <span data-ess-b className="block italic text-oak-beige">
              <Lines lines={["Collection"]} />
            </span>
          </h2>
          <div className="mx-auto mt-10 max-w-md">
            <p data-ess-copy className="text-sm font-light leading-relaxed text-oak-ivory/90 md:text-base">
              Twelve foundational pieces, cut from natural fibres in a quiet palette — the wardrobe everything else is built upon.
            </p>
            <div data-ess-copy className="mt-8">
              <Button onClick={() => scrollToTarget("#shop")}>Shop Now</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
