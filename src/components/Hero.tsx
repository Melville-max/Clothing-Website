import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { IMAGES, pxSet, pxw } from "@/data/products";
import { scrollToTarget } from "@/lib/scroll";
import Button from "./Button";
import { Lines } from "./Reveal";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    const ctx = gsap.context(() => {
      // ---- Intro (time-based) ----
      const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
      intro
        .fromTo("[data-hero-img]", { scale: 1.28 }, { scale: 1.06, duration: 3, ease: "power3.out" }, 0)
        .fromTo("[data-hero-veil]", { opacity: 1 }, { opacity: 0, duration: 1.6, ease: "power2.inOut" }, 0)
        .fromTo("[data-line]", { yPercent: 118, rotate: 2 }, { yPercent: 0, rotate: 0, duration: 1.5, stagger: 0.14 }, 0.5)
        .fromTo("[data-hero-fade]", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.14 }, 1.1)
        .fromTo("[data-hero-rule]", { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: "power3.inOut" }, 0.9);

      // ---- Scroll-scrubbed cinematic push-in & parallax ----
      const scrub = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-hero-media]", { yPercent: 14, ease: "none", scrollTrigger: scrub });
      gsap.to("[data-hero-zoom]", { scale: 1.22, ease: "none", scrollTrigger: scrub });
      gsap.to("[data-hero-content]", { yPercent: -22, autoAlpha: 0, ease: "none", scrollTrigger: { ...scrub, end: "70% top" } });
      gsap.to("[data-hero-shade]", { opacity: 0.85, ease: "none", scrollTrigger: scrub });
    }, root);
    return () => ctx.revert();
  }, []);

  const src = IMAGES.hero;
  return (
    <section id="home" ref={root} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-oak-navy">
      <div data-hero-media className="absolute inset-x-0 -top-[8%] h-[116%]">
        <div data-hero-zoom className="h-full w-full">
          <img
            data-hero-img
            src={pxw(src, 1920)}
            srcSet={pxSet(src)}
            sizes="100vw"
            alt="OAKORY campaign — a model in a tailored grey suit against a quiet minimalist backdrop"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[60%_18%]"
          />
        </div>
      </div>

      {/* gradients keep type legible while the model stays the focus */}
      <div className="absolute inset-0 bg-gradient-to-r from-oak-navy/75 via-oak-navy/15 to-transparent max-md:from-oak-navy/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-oak-navy via-oak-navy/10 to-oak-navy/30" />
      <div data-hero-shade className="absolute inset-0 bg-oak-navy opacity-0" />
      <div data-hero-veil className="pointer-events-none absolute inset-0 bg-oak-navy opacity-0" />

      <div
        data-hero-content
        className="absolute inset-x-0 bottom-0 mx-auto flex max-w-[1800px] flex-col justify-end px-5 pb-16 md:px-10 md:pb-20"
      >
        <p data-hero-fade className="mb-6 flex items-center gap-4 text-[0.68rem] font-medium uppercase tracking-[0.34em] text-oak-beige">
          <span data-hero-rule className="block h-px w-12 origin-left bg-oak-beige" />
          Autumn / Winter Campaign
        </p>
        <h1 className="max-w-[16ch] font-serif text-[clamp(2.9rem,7.4vw,7.2rem)] font-light leading-[0.98] tracking-[-0.015em] text-oak-ivory">
          <Lines lines={["Designed for", <em key="a" className="font-light italic text-oak-beige">the Art of</em>, "Everyday."]} />
        </h1>
        <div className="mt-8 flex flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-md">
            <p data-hero-fade className="text-sm font-light leading-relaxed text-oak-ivory/85 md:text-base">
              Timeless essentials. Exceptional comfort. Effortless style.
            </p>
            <div data-hero-fade className="mt-7">
              <Button onClick={() => scrollToTarget("#collections")}>Explore Collection</Button>
            </div>
          </div>
          <div data-hero-fade className="hidden items-center gap-4 text-[0.64rem] uppercase tracking-[0.34em] text-oak-ivory/70 md:flex">
            <span>Scroll</span>
            <span className="scroll-line relative block h-14 w-px overflow-hidden bg-oak-ivory/25" />
          </div>
        </div>
      </div>
    </section>
  );
}
