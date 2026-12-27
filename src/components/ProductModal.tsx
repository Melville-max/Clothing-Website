import { useEffect, useRef, useState } from "react";
import { formatPrice, getProduct, px, type Product } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { usePresence } from "@/hooks/usePresence";
import Button from "./Button";
import { ArrowLeftIcon, ArrowRightIcon, ChevronIcon, CloseIcon, HeartIcon, MinusIcon, PlusIcon } from "./Icons";
import { HeartButton, SizeChips, Swatches } from "./ProductParts";
import { cn } from "@/utils/cn";

const guide = {
  tops: {
    head: ["Size", "Chest", "Waist", "Length"],
    rows: [
      ["XS", "86–91", "71–76", "68"],
      ["S", "91–96", "76–81", "70"],
      ["M", "96–101", "81–86", "72"],
      ["L", "101–106", "86–91", "74"],
      ["XL", "106–111", "91–96", "76"],
    ],
  },
  bottoms: {
    head: ["Waist", "Hip", "Inseam", "Rise"],
    rows: [
      ["30", "94", "81", "28"],
      ["32", "98", "82", "28.5"],
      ["34", "102", "83", "29"],
      ["36", "106", "84", "29.5"],
      ["38", "110", "85", "30"],
    ],
  },
};

function Accordion({ title, open, onToggle, children }: { title: string; open: boolean; onToggle: () => void; children: React.ReactNode }) {
  return (
    <div className="border-t border-oak-navy/15">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-4 text-left text-[0.7rem] uppercase tracking-[0.24em]"
      >
        {title}
        <ChevronIcon width={16} height={16} className={cn("transition-transform duration-500", open && "rotate-180")} />
      </button>
      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <div className="pb-5 text-sm font-light leading-relaxed text-oak-navy/80">{children}</div>
        </div>
      </div>
    </div>
  );
}

function ModalBody({ product, shown }: { product: Product; shown: boolean }) {
  const { addToCart, toggleWishlist, wishlist, closeProduct, setCartOpen } = useStore();
  const [idx, setIdx] = useState(0);
  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState(product.sizeType === "bottoms" ? product.sizes[2] : "M");
  const [qty, setQty] = useState(1);
  const [acc, setAcc] = useState<string | null>("material");
  const [showGuide, setShowGuide] = useState(false);
  const [added, setAdded] = useState(false);
  const g = product.gallery;
  const liked = wishlist.includes(product.id);

  useEffect(() => {
    if (!added) return;
    const t = window.setTimeout(() => setAdded(false), 1800);
    return () => window.clearTimeout(t);
  }, [added]);

  const go = (d: number) => setIdx((i) => (i + d + g.length) % g.length);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g.length]);

  const table = guide[product.sizeType];
  const reveal = (i: number) => ({
    style: { transitionDelay: shown ? `${350 + i * 70}ms` : "0ms" },
    className: cn(
      "transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
      shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
    ),
  });

  return (
    <div className="grid md:h-full md:grid-cols-[1.12fr_1fr]">
      {/* Gallery */}
      <div className="relative flex flex-col bg-oak-beige/40 md:h-full md:flex-row-reverse">
        <div className="relative aspect-[4/5] w-full overflow-hidden md:aspect-auto md:h-full md:flex-1">
          {g.map((im, i) => (
            <div
              key={i}
              className={cn(
                "absolute inset-0 transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                i === idx ? "scale-100 opacity-100" : "scale-[1.06] opacity-0",
              )}
              aria-hidden={i !== idx}
            >
              <img
                src={px(im.id, 1000, 1250)}
                alt={`${product.name} — ${im.label} view`}
                loading={i === 0 ? "eager" : "lazy"}
                className="h-full w-full object-cover"
                style={im.zoom ? { transform: `scale(${im.zoom})`, transformOrigin: im.origin ?? "50% 50%" } : undefined}
              />
            </div>
          ))}
          <div className="absolute bottom-4 left-4 bg-oak-ivory px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.22em] text-oak-navy">
            {g[idx].label} · {idx + 1}/{g.length}
          </div>
          <div className="absolute bottom-4 right-4 flex gap-2">
            {[-1, 1].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => go(d)}
                aria-label={d < 0 ? "Previous image" : "Next image"}
                className="flex h-10 w-10 items-center justify-center bg-oak-ivory text-oak-navy transition-colors duration-500 hover:bg-oak-navy hover:text-oak-ivory"
              >
                {d < 0 ? <ArrowLeftIcon width={16} height={16} /> : <ArrowRightIcon width={16} height={16} />}
              </button>
            ))}
          </div>
        </div>
        <div className="flex gap-2 overflow-x-auto p-3 hide-scrollbar md:w-24 md:flex-col md:overflow-y-auto md:p-3">
          {g.map((im, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`Show ${im.label} view`}
              className={cn(
                "relative aspect-[4/5] w-16 shrink-0 overflow-hidden border transition-all duration-500 md:w-full",
                i === idx ? "border-oak-navy" : "border-transparent opacity-60 hover:opacity-100",
              )}
            >
              <img
                src={px(im.id, 160, 200)}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover"
                style={im.zoom ? { transform: `scale(${im.zoom})`, transformOrigin: im.origin ?? "50% 50%" } : undefined}
              />
              <span className="absolute inset-x-0 bottom-0 bg-oak-navy/70 py-0.5 text-center text-[0.5rem] uppercase tracking-widest text-oak-ivory">
                {im.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Info */}
      <div data-lenis-prevent className="thin-scroll px-6 pb-10 pt-8 text-oak-navy md:h-full md:overflow-y-auto md:px-10 md:pt-12">
        <div {...reveal(0)}>
          <p className="text-[0.66rem] uppercase tracking-[0.3em] text-oak-slate">{product.category}</p>
          <h2 className="mt-3 font-serif text-4xl font-light leading-[1.05] md:text-5xl">{product.name}</h2>
          <p className="mt-4 text-xl tracking-wide">{formatPrice(product.price)}</p>
        </div>
        <p {...reveal(1)} className={cn("mt-6 text-sm font-light leading-relaxed text-oak-navy/80", reveal(1).className)}>
          {product.description}
        </p>

        <div {...reveal(2)} className={cn("mt-8", reveal(2).className)}>
          <div className="mb-3 flex items-center justify-between text-[0.68rem] uppercase tracking-[0.24em]">
            <span>
              Colour — <span className="text-oak-slate">{product.colors[colorIdx].name}</span>
            </span>
          </div>
          <Swatches colors={product.colors} value={colorIdx} onChange={setColorIdx} size={28} />
        </div>

        <div {...reveal(3)} className={cn("mt-7", reveal(3).className)}>
          <div className="mb-3 flex items-center justify-between text-[0.68rem] uppercase tracking-[0.24em]">
            <span>
              Size — <span className="text-oak-slate">{size}</span>
            </span>
            <button type="button" onClick={() => setShowGuide((v) => !v)} className="text-link tracking-[0.2em]">
              Size Guide
            </button>
          </div>
          <SizeChips sizes={product.sizes} value={size} onChange={setSize} large />
          <div
            className={cn(
              "grid transition-[grid-template-rows] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
              showGuide ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
            )}
          >
            <div className="overflow-hidden">
              <table className="mt-5 w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-oak-navy/25 text-[0.62rem] uppercase tracking-[0.2em] text-oak-slate">
                    {table.head.map((h) => (
                      <th key={h} className="py-2 font-medium">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {table.rows.map((r) => (
                    <tr key={r[0]} className={cn("border-b border-oak-navy/10", r[0] === size && "bg-oak-beige/40")}>
                      {r.map((c, i) => (
                        <td key={i} className="py-2">
                          {c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-2 text-[0.65rem] text-oak-navy/60">Measurements in cm. Between sizes? Size up for a relaxed fit.</p>
            </div>
          </div>
        </div>

        <div {...reveal(4)} className={cn("mt-8 flex items-stretch gap-3", reveal(4).className)}>
          <div className="flex items-center border border-oak-navy/25" aria-label="Quantity">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="flex h-full w-11 items-center justify-center transition-colors hover:bg-oak-beige/50"
            >
              <MinusIcon width={14} height={14} />
            </button>
            <span key={qty} className="tick w-8 text-center text-sm">
              {qty}
            </span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => setQty((q) => Math.min(10, q + 1))}
              className="flex h-full w-11 items-center justify-center transition-colors hover:bg-oak-beige/50"
            >
              <PlusIcon width={14} height={14} />
            </button>
          </div>
          <Button
            variant="dark"
            full
            arrow={!added}
            onClick={() => {
              addToCart(product, { size, color: product.colors[colorIdx].name, qty });
              setAdded(true);
            }}
            className="flex-1"
          >
            {added ? "Added to Bag ✓" : `Add to Cart — ${formatPrice(product.price * qty)}`}
          </Button>
          <HeartButton
            active={liked}
            onClick={() => toggleWishlist(product.id)}
            className="!h-auto w-14 shrink-0 border border-oak-navy/25 !bg-transparent !text-oak-navy hover:!bg-oak-beige/50"
          />
        </div>
        {added && (
          <button
            type="button"
            onClick={() => {
              closeProduct();
              setCartOpen(true);
            }}
            className="tick text-link mt-4 text-[0.66rem] uppercase tracking-[0.22em]"
          >
            View your bag ↗
          </button>
        )}

        <div {...reveal(5)} className={cn("mt-10", reveal(5).className)}>
          <Accordion title="Material" open={acc === "material"} onToggle={() => setAcc(acc === "material" ? null : "material")}>
            <ul className="list-disc space-y-1 pl-4">
              {product.material.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </Accordion>
          <Accordion title="Care" open={acc === "care"} onToggle={() => setAcc(acc === "care" ? null : "care")}>
            <ul className="list-disc space-y-1 pl-4">
              {product.care.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </Accordion>
          <Accordion title="Delivery & Returns" open={acc === "delivery"} onToggle={() => setAcc(acc === "delivery" ? null : "delivery")}>
            Complimentary shipping on orders over $250. Free returns within 30 days, in original condition.
          </Accordion>
          <div className="border-t border-oak-navy/15" />
        </div>
        <p className="mt-6 hidden items-center gap-2 text-[0.62rem] uppercase tracking-[0.22em] text-oak-navy/50 md:flex">
          <HeartIcon width={12} height={12} /> Use ← → to browse the gallery
        </p>
      </div>
    </div>
  );
}

export default function ProductModal() {
  const { activeProductId, closeProduct } = useStore();
  const { mounted, shown } = usePresence(!!activeProductId, 700);
  const last = useRef<Product | undefined>(undefined);
  if (activeProductId) last.current = getProduct(activeProductId);
  const product = last.current;

  useEffect(() => {
    if (!activeProductId) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeProduct();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeProductId, closeProduct]);

  if (!mounted || !product) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-stretch justify-center md:items-center md:p-8" role="dialog" aria-modal="true" aria-label={product.name}>
      <div
        onClick={closeProduct}
        className={cn("absolute inset-0 bg-oak-navy/80 backdrop-blur-sm transition-opacity duration-700", shown ? "opacity-100" : "opacity-0")}
      />
      <div
        data-lenis-prevent
        className={cn(
          "relative w-full max-w-[1200px] overflow-y-auto bg-oak-ivory transition-[clip-path,transform] duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)] md:h-[min(86vh,820px)] md:overflow-hidden",
          shown ? "translate-y-0 [clip-path:inset(0_0_0_0)]" : "translate-y-10 [clip-path:inset(100%_0_0_0)]",
        )}
      >
        <button
          type="button"
          onClick={closeProduct}
          aria-label="Close product"
          className="absolute right-3 top-3 z-20 flex h-11 w-11 items-center justify-center bg-oak-ivory/90 text-oak-navy transition-colors duration-500 hover:bg-oak-navy hover:text-oak-ivory md:right-4 md:top-4"
        >
          <CloseIcon />
        </button>
        <ModalBody key={product.id} product={product} shown={shown} />
      </div>
    </div>
  );
}
