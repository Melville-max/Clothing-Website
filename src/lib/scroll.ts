import type Lenis from "lenis";

let lenis: Lenis | null = null;
let locks = 0;

export const setLenis = (l: Lenis | null) => {
  lenis = l;
};
export const getLenis = () => lenis;

export function scrollToTarget(target: string | number) {
  if (lenis) {
    lenis.scrollTo(target as string, {
      duration: 1.9,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
    });
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
  } else {
    document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
  }
}

export function lockScroll() {
  locks += 1;
  if (locks > 1) return;
  if (lenis) lenis.stop();
  else document.documentElement.style.overflow = "hidden";
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks > 0) return;
  if (lenis) lenis.start();
  document.documentElement.style.overflow = "";
}
