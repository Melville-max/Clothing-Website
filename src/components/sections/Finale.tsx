import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { IMAGES, pxSet, pxw } from "@/data/products";
import { scrollToTarget } from "@/lib/scroll";
import Button from "../Button";
import { Lines } from "../Reveal";

/** Final campaign: pinned clip-path reveal with a slow cinematic zoom-out. */
export default function Finale() {
  const wrap = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !section.current) return;
    const mm = gsap.matchMedia();
    mm.add({ desktop: "(min-width: 1024px)", mobile: "(max-width: 1023px)" }, (ctx) => {
      const desktop = !!ctx.conditions?.desktop;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: desktop
          ? { trigger: section.current, start: "top top", end: "+=140%", pin: true, scrub: 1, anticipatePin: 1 }
          : { trigger: section.current, start: "top 80%", end: "center 40%", scrub: 0.8 },
      });
      tl.fromTo(
        "[data-fin-clip]",
        { clipPath: desktop ? "inset(14% 14% 14% 14%)" : "inset(8% 6% 8% 6%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1 },
        0,
      )
        .fromTo("[data-fin-img]", { scale: 1.45 }, { scale: 1, duration: 2 }, 0)
        .fromTo("[data-fin-dim]", { opacity: 0.1 }, { opacity: 0.5, duration: 1 }, 0)
        .fromTo(
          "[data-line]",
          { yPercent: 118 },
          { yPercent: 0, stagger: 0.12, duration: 0.55, ease: "power3.out" },
          0.7,
        )
        .fromTo(
          "[data-fin-fade]",
          { autoAlpha: 0, y: 30 },
          { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.45, ease: "power2.out" },
          1.05,
        );
    }, wrap.current!);
    return () => mm.revert();
  }, []);

  const id = IMAGES.finale;
  return (
    <div id="finale" ref={wrap}>
      <section ref={section} className="relative flex h-[100svh] min-h-[640px] items-center justify-center overflow-hidden bg-oak-navy">
        <div data-fin-clip className="absolute inset-0 overflow-hidden">
          <img
            data-fin-img
            src={pxw(id, 1920)}
            srcSet={pxSet(id)}
            sizes="100vw"
            loading="lazy"
            decoding="async"
            alt="OAKORY campaign finale — a model in minimal modern architecture"
            className="h-full w-full object-cover object-[50%_25%]"
          />
          <div data-fin-dim className="absolute inset-0 bg-oak-navy opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-t from-oak-navy/80 via-transparent to-oak-navy/30" />
        </div>
        <div className="relative z-10 px-5 text-center text-oak-ivory">
          <p data-fin-fade className="mb-8 text-[0.68rem] font-medium uppercase tracking-[0.34em] text-oak-beige">
            The Campaign
          </p>
          <h2 className="font-serif text-[clamp(3rem,8.4vw,8.6rem)] font-light leading-[0.98] tracking-[-0.02em]">
            <Lines lines={["Timeless Style.", <em key="m" className="font-light text-oak-beige">Made to Last.</em>]} />
          </h2>
          <p data-fin-fade className="mx-auto mt-8 max-w-md text-sm font-light text-oak-ivory/90 md:text-base">
            Discover the OAKORY collection.
          </p>
          <div data-fin-fade className="mt-9">
            <Button onClick={() => scrollToTarget("#shop")}>Explore the Collection</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
