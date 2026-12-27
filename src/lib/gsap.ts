import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger };

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

interface CardOpts {
  containerAnimation?: gsap.core.Animation;
  fromX?: number;
}

/**
 * Cinematic product reveal, bound to scroll position:
 *  1. image is unmasked (clip-path) while it scales down from 1.35 → 1  (scrubbed)
 *  2. the whole card emerges from the bottom / side                       (scrubbed)
 *  3. name → price → description → options → CTAs fade in, staggered      (timed)
 * Must be called inside a gsap.context / matchMedia so it is cleaned up.
 */
export function animateProductCard(card: HTMLElement, opts: CardOpts = {}) {
  const { containerAnimation, fromX = 0 } = opts;
  const clip = card.querySelector<HTMLElement>("[data-clip]");
  const img = card.querySelector<HTMLElement>("[data-img]");
  const emerge = card.querySelector<HTMLElement>("[data-emerge]");
  const metaWrap = card.querySelector<HTMLElement>("[data-meta-wrap]");
  const meta = card.querySelectorAll<HTMLElement>("[data-meta]");
  if (!clip || !img || !emerge || !metaWrap) return;

  const horizontal = !!containerAnimation;
  const scrub = {
    trigger: card,
    containerAnimation,
    start: horizontal ? "left 96%" : "top 94%",
    end: horizontal ? "left 58%" : "top 48%",
    scrub: 0.7,
  };

  gsap.fromTo(
    clip,
    { clipPath: "inset(100% 0% 0% 0%)" },
    { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.inOut", scrollTrigger: scrub },
  );
  gsap.fromTo(img, { scale: 1.38 }, { scale: 1, ease: "none", scrollTrigger: scrub });
  gsap.fromTo(
    emerge,
    horizontal ? { scale: 0.9, y: 40 } : { y: 90, x: fromX },
    { y: 0, x: 0, scale: 1, ease: "none", scrollTrigger: scrub },
  );

  gsap.fromTo(
    meta,
    { autoAlpha: 0, y: 26 },
    {
      autoAlpha: 1,
      y: 0,
      duration: 1,
      ease: "power3.out",
      stagger: 0.11,
      delay: 0.25,
      scrollTrigger: {
        trigger: metaWrap,
        containerAnimation,
        start: horizontal ? "left 80%" : "top 90%",
        toggleActions: "play none none reverse",
      },
    },
  );
}
