import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { formatPrice, px, type Product } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { animateProductCard, gsap, prefersReducedMotion } from "@/lib/gsap";
import Button from "./Button";
import { HeartButton, Swatches, SizeChips } from "./ProductParts";
import { cn } from "@/utils/cn";

interface Props {
  product: Product;
  tone?: "light" | "dark";
  /** Create its own scroll reveal. Set false when a parent drives it (horizontal track). */
  selfAnimate?: boolean;
  fromX?: number;
  eager?: boolean;
  compact?: boolean;
  className?: string;
}

export default function ProductCard({
  product,
  tone = "light",
  selfAnimate = true,
  fromX = 0,
  eager,
  compact,
  className,
}: Props) {
  const { addToCart, openProduct, toggleWishlist, wishlist } = useStore();
  const ref = useRef<HTMLElement>(null);
  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState(product.sizeType === "bottoms" ? product.sizes[2] : "M");
  const [added, setAdded] = useState(false);
  const light = tone === "light";

  useLayoutEffect(() => {
    if (!selfAnimate || prefersReducedMotion() || !ref.current) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 0px)", () => {
      animateProductCard(ref.current!, { fromX });
    });
    return () => mm.revert();
  }, [selfAnimate, fromX]);

  useEffect(() => {
    if (!added) return;
    const t = window.setTimeout(() => setAdded(false), 1800);
    return () => window.clearTimeout(t);
  }, [added]);

  const handleAdd = () => {
    addToCart(product, { size, color: product.colors[colorIdx].name });
    setAdded(true);
  };

  const open = () => openProduct(product.id);
  const main = product.gallery[0];

  return (
    <article ref={ref} data-card className={cn("group relative", className)}>
      <div data-emerge>
        <div className="relative">
          <div
            data-clip
            className={cn(
              "relative aspect-[4/5] cursor-pointer overflow-hidden",
              light ? "bg-oak-beige/40" : "bg-oak-dark",
            )}
            onClick={open}
            role="button"
            tabIndex={0}
            aria-label={`View ${product.name}`}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), open())}
          >
            <div className="h-full w-full transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]">
              <img
                data-img
                src={px(main.id, 720, 900)}
                srcSet={`${px(main.id, 480, 600)} 480w, ${px(main.id, 720, 900)} 720w, ${px(main.id, 1000, 1250)} 1000w`}
                sizes="(min-width:1024px) 34vw, 90vw"
                alt={`${product.name} — ${main.label} view`}
                loading={eager ? "eager" : "lazy"}
                decoding="async"
                draggable={false}
                className="h-full w-full object-cover will-change-transform"
              />
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-oak-navy/75 px-5 py-4 text-[0.66rem] uppercase tracking-[0.24em] text-oak-ivory backdrop-blur-sm transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 max-md:hidden">
              <span>View Product</span>
              <span>↗</span>
            </div>
          </div>
          {product.tag && (
            <span className="pointer-events-none absolute left-3 top-3 bg-oak-ivory px-3 py-1.5 text-[0.6rem] font-medium uppercase tracking-[0.22em] text-oak-navy">
              {product.tag}
            </span>
          )}
          <HeartButton
            active={wishlist.includes(product.id)}
            onClick={() => toggleWishlist(product.id)}
            className="absolute right-3 top-3"
          />
        </div>

        <div data-meta-wrap className={cn("pt-5", light ? "text-oak-navy" : "text-oak-ivory")}>
          <div className="flex items-baseline justify-between gap-4">
            <h3 data-meta className="font-serif text-2xl leading-tight md:text-[1.7rem]">
              <button type="button" onClick={open} className="text-left text-link">
                {product.name}
              </button>
            </h3>
            <span data-meta className="shrink-0 text-sm tracking-wider">
              {formatPrice(product.price)}
            </span>
          </div>
          <p data-meta className="mt-1 text-[0.65rem] uppercase tracking-[0.24em] opacity-55">
            {product.category}
          </p>
          <p
            data-meta
            className={cn("mt-3 max-w-md text-sm font-light leading-relaxed opacity-75", compact && "line-clamp-2")}
          >
            {product.short}
          </p>
          <div data-meta className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <Swatches colors={product.colors} value={colorIdx} onChange={setColorIdx} tone={tone} />
            <span className="text-[0.65rem] uppercase tracking-[0.2em] opacity-60">
              {product.colors[colorIdx].name}
            </span>
          </div>
          <div data-meta className="mt-3">
            <SizeChips sizes={product.sizes} value={size} onChange={setSize} tone={tone} />
          </div>
          <div data-meta className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button variant={light ? "dark" : "light"} onClick={handleAdd} arrow={!added} className="px-6 py-3.5">
              {added ? "Added ✓" : "Add to Cart"}
            </Button>
            <button
              type="button"
              onClick={open}
              className="text-link text-[0.66rem] uppercase tracking-[0.22em] opacity-80 hover:opacity-100"
            >
              View Product ↗
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
