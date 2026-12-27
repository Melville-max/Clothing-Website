import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { IMAGES, byIds, pxSet, pxw } from "@/data/products";
import { scrollToTarget } from "@/lib/scroll";
import Button from "../Button";
import ProductCard from "../ProductCard";
import { Eyebrow } from "../Reveal";

const items = byIds(["field-jacket", "dune-trench", "check-overcoat"]);

export default function OuterwearEdit() {
  const root = useRef<HTMLElement>(null);
  const banner = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !root.current || !banner.current) return;
    const mm = gsap.matchMedia();
    {
      mm.add({ desktop: "(min-width: 1024px)", mobile: "(max-width: 1023px)" }, (c) => {
        const desktop = !!c.conditions?.desktop;
        // Mask opens as the banner rises into view
        gsap.fromTo(
          "[data-ow-clip]",
          { clipPath: desktop ? "inset(14% 8% 14% 8%)" : "inset(6% 4% 6% 4%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: { trigger: banner.current, start: "top 95%", end: "top 15%", scrub: true },
          },
        );
        // Parallax + cinematic zoom-out across the whole banner journey
        gsap.fromTo(
          "[data-ow-img]",
          { yPercent: desktop ? -11 : -7, scale: 1.25 },
          {
            yPercent: desktop ? 11 : 7,
            scale: 1.04,
            ease: "none",
            scrollTrigger: { trigger: banner.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
        // Title text counter-drifts for depth
        gsap.fromTo(
          "[data-ow-text]",
          { yPercent: 18 },
          {
            yPercent: -18,
            ease: "none",
            scrollTrigger: { trigger: banner.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
        gsap.fromTo(
          "[data-ow-line]",
          { yPercent: 118 },
          {
            yPercent: 0,
            duration: 1.4,
            ease: "expo.out",
            stagger: 0.12,
            scrollTrigger: { trigger: banner.current, start: "top 45%", toggleActions: "play none none reverse" },
          },
        );
        gsap.fromTo(
          "[data-ow-fade]",
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.1,
            stagger: 0.15,
            delay: 0.3,
            ease: "power3.out",
            scrollTrigger: { trigger: banner.current, start: "top 40%", toggleActions: "play none none reverse" },
          },
        );

        if (desktop) {
          gsap.fromTo(
            "[data-ow-col='1']",
            { y: 60 },
            { y: -40, ease: "none", scrollTrigger: { trigger: grid.current, start: "top bottom", end: "bottom top", scrub: true } },
          );
          gsap.fromTo(
            "[data-ow-col='2']",
            { y: 0 },
            { y: -120, ease: "none", scrollTrigger: { trigger: grid.current, start: "top bottom", end: "bottom top", scrub: true } },
          );
        }
      }, root.current!);
    }
    return () => mm.revert();
  }, []);

  const id = IMAGES.outerwear;
  return (
    <div id="outerwear">
      <section ref={root} className="relative overflow-hidden bg-oak-dark text-oak-ivory">
        <div ref={banner} className="relative h-[110svh] min-h-[640px] overflow-hidden bg-oak-dark lg:h-[135vh]">
          <div data-ow-clip className="absolute inset-0 overflow-hidden">
            <img
              data-ow-img
              src={pxw(id, 1920)}
              srcSet={pxSet(id)}
              sizes="100vw"
              loading="lazy"
              decoding="async"
              alt="Two women in sand-coloured trench coats among desert dunes"
              className="absolute -top-[14%] h-[128%] w-full object-cover will-change-transform"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-oak-dark via-oak-dark/20 to-oak-navy/45" />
          </div>
          <div
            data-ow-text
            className="absolute inset-x-0 bottom-[18%] mx-auto flex max-w-[1500px] flex-col px-5 md:px-10 lg:bottom-[24%]"
          >
            <div data-ow-fade>
              <Eyebrow className="mb-6 text-oak-beige">Chapter III — Outerwear</Eyebrow>
            </div>
            <h2 className="font-serif text-[clamp(3.4rem,9vw,9.5rem)] font-light leading-[0.95] tracking-[-0.02em]">
              <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
                <span data-ow-line className="block">The Outerwear</span>
              </span>
              <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
                <span data-ow-line className="block italic text-oak-beige">Edit</span>
              </span>
            </h2>
            <div data-ow-fade className="mt-8 flex max-w-xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <p className="max-w-sm text-sm font-light leading-relaxed text-oak-ivory/85 md:text-base">
                Coats and jackets with architecture and ease — tailored to be worn all season, and for many seasons after.
              </p>
              <Button onClick={() => scrollToTarget("#ow-grid")}>Discover More</Button>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-[1500px] px-5 pb-32 pt-24 md:px-10 md:pb-52 md:pt-36">
          <div id="ow-grid" ref={grid} className="grid gap-x-[4vw] gap-y-24 lg:grid-cols-3">
            <div data-ow-col="0">
              <ProductCard product={items[0]} tone="dark" fromX={-70} />
            </div>
            <div data-ow-col="1" className="lg:mt-32">
              <ProductCard product={items[1]} tone="dark" fromX={0} />
            </div>
            <div data-ow-col="2" className="lg:mt-64">
              <ProductCard product={items[2]} tone="dark" fromX={70} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
