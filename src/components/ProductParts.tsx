import { useEffect, useState } from "react";
import { HeartIcon } from "./Icons";
import type { ProductColor } from "@/data/products";
import { cn } from "@/utils/cn";

export function HeartButton({
  active,
  onClick,
  className,
}: {
  active: boolean;
  onClick: () => void;
  className?: string;
}) {
  const [pop, setPop] = useState(false);
  useEffect(() => {
    if (!active) return;
    setPop(true);
    const t = window.setTimeout(() => setPop(false), 600);
    return () => window.clearTimeout(t);
  }, [active]);
  return (
    <button
      type="button"
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={active}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={cn(
        "flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-sm transition-colors duration-500",
        active ? "bg-oak-ivory text-oak-navy" : "bg-oak-navy/35 text-oak-ivory hover:bg-oak-ivory hover:text-oak-navy",
        className,
      )}
    >
      <HeartIcon width={18} height={18} filled={active} className={pop ? "heart-pop" : ""} />
    </button>
  );
}

export function Swatches({
  colors,
  value,
  onChange,
  tone = "light",
  size = 16,
}: {
  colors: ProductColor[];
  value: number;
  onChange: (i: number) => void;
  tone?: "light" | "dark";
  size?: number;
}) {
  return (
    <div className="flex items-center gap-2.5" role="radiogroup" aria-label="Colour">
      {colors.map((c, i) => (
        <button
          key={c.name}
          type="button"
          role="radio"
          aria-checked={value === i}
          aria-label={c.name}
          title={c.name}
          onClick={(e) => {
            e.stopPropagation();
            onChange(i);
          }}
          className={cn(
            "rounded-full border transition-all duration-500",
            value === i
              ? tone === "light"
                ? "ring-1 ring-oak-navy ring-offset-2 ring-offset-transparent"
                : "ring-1 ring-oak-ivory ring-offset-2 ring-offset-transparent"
              : "hover:scale-110",
            tone === "light" ? "border-oak-navy/25" : "border-oak-ivory/30",
          )}
          style={{ background: c.hex, width: size, height: size }}
        />
      ))}
    </div>
  );
}

export function SizeChips({
  sizes,
  value,
  onChange,
  tone = "light",
  large,
}: {
  sizes: string[];
  value: string;
  onChange: (s: string) => void;
  tone?: "light" | "dark";
  large?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Size">
      {sizes.map((s) => {
        const on = value === s;
        return (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={(e) => {
              e.stopPropagation();
              onChange(s);
            }}
            className={cn(
              "border transition-colors duration-500",
              large ? "min-w-12 px-3.5 py-2.5 text-xs" : "min-w-8 px-2 py-1.5 text-[0.68rem]",
              "tracking-wider",
              tone === "light"
                ? on
                  ? "border-oak-navy bg-oak-navy text-oak-ivory"
                  : "border-oak-navy/20 text-oak-navy/70 hover:border-oak-navy"
                : on
                  ? "border-oak-ivory bg-oak-ivory text-oak-navy"
                  : "border-oak-ivory/25 text-oak-ivory/70 hover:border-oak-ivory",
            )}
          >
            {s}
          </button>
        );
      })}
    </div>
  );
}
