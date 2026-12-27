import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { IMAGES, px } from "@/data/products";
import { Eyebrow } from "../Reveal";

const statement =
  "OAKORY began with a simple conviction — that the clothes you reach for every morning should be the finest you own. Natural fibres, patient tailoring, and silhouettes made to outlast the season.";

const stats = [
  { n: "100%", l: "Natural & responsible fibres" },
  { n: "12", l: "Pieces in the permanent wardrobe" },
  { n: "10 yrs", l: "Of mending & care, free" },
];

export default function About() {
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
          ? { trigger: section.current, start: "top top", end: "+=170%", pin: true, scrub: 1, anticipatePin: 1 }
          : { trigger: section.current, start: "top 70%", end: "bottom 75%", scrub: 0.8 },
      });
      tl.fromTo("[data-word]", { opacity: 0.14 }, { opacity: 1, stagger: 0.08, duration: 0.4 }, 0)
        .fromTo("[data-about-a]", { yPercent: 30, scale: 0.9 }, { yPercent: -30, scale: 1.05, duration: 4 }, 0)
        .fromTo("[data-about-b]", { yPercent: 60, scale: 0.95 }, { yPercent: -45, scale: 1, duration: 4 }, 0)
        .fromTo("[data-stat]", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, stagger: 0.15, duration: 0.5, ease: "power2.out" }, ">-1.2");
    }, wrap.current!);
    return () => mm.revert();
  }, []);

  return (
    <div id="about" ref={wrap}>
      <section ref={section} className="relative overflow-hidden bg-oak-sage text-oak-navy lg:flex lg:h-screen lg:items-center">
        <div
          data-about-a
          className="absolute -left-4 top-24 hidden aspect-[3/4] w-[16vw] overflow-hidden lg:block xl:left-[4vw]"
        >
          <img src={px(IMAGES.about1, 480, 640)} loading="lazy" alt="Cashmere knitwear detail" className="h-full w-full object-cover" />
        </div>
        <div
          data-about-b
          className="absolute -right-4 top-40 hidden aspect-[3/4] w-[14vw] overflow-hidden lg:block xl:right-[5vw]"
        >
          <img src={px(IMAGES.about2, 480, 640)} loading="lazy" alt="Unstructured tailoring detail" className="h-full w-full object-cover" />
        </div>

        <div className="relative mx-auto max-w-[1100px] px-5 py-28 text-center md:px-10 lg:py-0">
          <Eyebrow className="mb-10 text-oak-navy/70">Chapter V — About OAKORY</Eyebrow>
          <p className="font-serif text-[clamp(1.9rem,4.2vw,4rem)] font-light leading-[1.18] tracking-[-0.01em]">
            {statement.split(" ").map((w, i) => (
              <span key={i} data-word className="inline-block pr-[0.28em]">
                {w}
              </span>
            ))}
          </p>
          <dl className="mt-16 grid gap-8 border-t border-oak-navy/25 pt-10 text-left sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.l} data-stat>
                <dt className="font-serif text-5xl font-light">{s.n}</dt>
                <dd className="mt-2 text-[0.66rem] uppercase tracking-[0.24em] text-oak-navy/70">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}
