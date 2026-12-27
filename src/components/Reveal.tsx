import { useLayoutEffect, useRef, type ElementType, type ReactNode } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/utils/cn";

/** Masked line markup. Each line slides up from behind an overflow mask. */
export function Lines({ lines, lineClass }: { lines: ReactNode[]; lineClass?: string }) {
  return (
    <>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
          <span data-line className={cn("block will-change-transform", lineClass)}>
            {l}
          </span>
        </span>
      ))}
    </>
  );
}

interface RevealTextProps {
  lines: ReactNode[];
  as?: ElementType;
  className?: string;
  lineClass?: string;
  start?: string;
  delay?: number;
}

/** Scroll-triggered masked text reveal. */
export function RevealText({ lines, as = "h2", className, lineClass, start = "top 88%", delay = 0 }: RevealTextProps) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as ElementType;

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-line]",
        { yPercent: 118, rotate: 2 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 1.3,
          ease: "expo.out",
          stagger: 0.12,
          delay,
          scrollTrigger: { trigger: ref.current, start, toggleActions: "play none none reverse" },
        },
      );
    }, ref);
    return () => ctx.revert();
  }, [start, delay]);

  return (
    <Tag ref={ref} className={className}>
      <Lines lines={lines} lineClass={lineClass} />
    </Tag>
  );
}

/** Scroll-triggered fade-and-rise for any block. */
export function FadeUp({
  children,
  className,
  delay = 0,
  y = 32,
  start = "top 90%",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  start?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { autoAlpha: 0, y },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.1,
          delay,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start, toggleActions: "play none none reverse" },
        },
      );
    }, ref);
    return () => ctx.revert();
  }, [delay, y, start]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("text-[0.68rem] font-medium uppercase tracking-[0.32em]", className)}>{children}</p>
  );
}
