import { useEffect, useMemo, useRef, useState } from "react";
import { formatPrice, getProduct, px, products } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { usePresence } from "@/hooks/usePresence";
import Button from "./Button";
import { CloseIcon, HeartIcon, SearchIcon } from "./Icons";
import { cn } from "@/utils/cn";

/* ---------------- Wishlist drawer ---------------- */
export function WishlistDrawer() {
  const { wishlist, wishlistOpen, setWishlistOpen, toggleWishlist, addToCart, openProduct } = useStore();
  const { mounted, shown } = usePresence(wishlistOpen, 750);

  useEffect(() => {
    if (!wishlistOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setWishlistOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [wishlistOpen, setWishlistOpen]);

  if (!mounted) return null;
  const close = () => setWishlistOpen(false);
  const items = wishlist.map(getProduct).filter(Boolean);

  return (
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label="Wishlist">
      <div onClick={close} className={cn("absolute inset-0 bg-oak-navy/70 backdrop-blur-sm transition-opacity duration-700", shown ? "opacity-100" : "opacity-0")} />
      <aside
        className={cn(
          "absolute inset-y-0 right-0 flex w-full max-w-[460px] flex-col bg-oak-ivory text-oak-navy transition-transform duration-[750ms] ease-[cubic-bezier(0.65,0,0.35,1)]",
          shown ? "translate-x-0" : "translate-x-full",
        )}
      >
        <header className="flex items-center justify-between border-b border-oak-navy/15 px-6 py-6 md:px-8">
          <h2 className="font-serif text-3xl font-light">
            Wishlist <span className="text-oak-slate">({items.length})</span>
          </h2>
          <button onClick={close} aria-label="Close wishlist" className="flex h-10 w-10 items-center justify-center hover:opacity-60">
            <CloseIcon />
          </button>
        </header>
        {items.length === 0 ? (
          <div className="tick flex flex-1 flex-col items-center justify-center px-8 text-center">
            <HeartIcon width={42} height={42} strokeWidth={0.8} className="text-oak-slate" />
            <h3 className="mt-8 font-serif text-4xl font-light">Nothing saved yet.</h3>
            <p className="mt-3 max-w-xs text-sm font-light text-oak-navy/65">Tap the heart on any piece to keep it here for later.</p>
            <div className="mt-10">
              <Button variant="dark" onClick={close}>Continue Shopping</Button>
            </div>
          </div>
        ) : (
          <ul data-lenis-prevent className="thin-scroll flex-1 divide-y divide-oak-navy/10 overflow-y-auto px-6 md:px-8">
            {items.map((p) => (
              <li key={p!.id} className="item-in flex gap-5 py-6">
                <button onClick={() => (close(), openProduct(p!.id))} className="aspect-[4/5] w-24 shrink-0 overflow-hidden bg-oak-beige/40" aria-label={`View ${p!.name}`}>
                  <img src={px(p!.gallery[0].id, 200, 250)} alt={p!.name} className="h-full w-full object-cover" />
                </button>
                <div className="flex flex-1 flex-col">
                  <h3 className="font-serif text-xl leading-tight">{p!.name}</h3>
                  <p className="mt-1 text-xs text-oak-navy/60">{p!.category}</p>
                  <p className="mt-2 text-sm">{formatPrice(p!.price)}</p>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <button
                      onClick={() => addToCart(p!, { size: p!.sizeType === "bottoms" ? p!.sizes[2] : "M", color: p!.colors[0].name })}
                      className="text-link text-[0.64rem] uppercase tracking-[0.22em]"
                    >
                      Add to Bag ↗
                    </button>
                    <button onClick={() => toggleWishlist(p!.id)} className="text-link text-[0.64rem] uppercase tracking-[0.22em] text-oak-navy/60">
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </aside>
    </div>
  );
}

/* ---------------- Search overlay ---------------- */
const suggestions = ["Oxford", "Linen", "Knitwear", "Jacket", "Trousers", "Seasonal"];

export function SearchOverlay() {
  const { searchOpen, setSearchOpen, openProduct } = useStore();
  const { mounted, shown } = usePresence(searchOpen, 700);
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!searchOpen) return;
    const t = window.setTimeout(() => input.current?.focus(), 400);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSearchOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [searchOpen, setSearchOpen]);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    return products.filter((p) =>
      [p.name, p.category, p.collection, p.short, ...p.colors.map((c) => c.name)].join(" ").toLowerCase().includes(s),
    );
  }, [q]);

  if (!mounted) return null;
  const close = () => setSearchOpen(false);

  return (
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label="Search">
      <div onClick={close} className={cn("absolute inset-0 bg-oak-navy/70 backdrop-blur-sm transition-opacity duration-700", shown ? "opacity-100" : "opacity-0")} />
      <div
        className={cn(
          "absolute inset-x-0 top-0 max-h-[100svh] overflow-y-auto bg-oak-navy text-oak-ivory transition-[clip-path] duration-[800ms] ease-[cubic-bezier(0.65,0,0.35,1)]",
          shown ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_100%_0)]",
        )}
        data-lenis-prevent
      >
        <div className="mx-auto max-w-[1100px] px-5 pb-14 pt-8 md:px-10">
          <div className="flex items-center justify-between">
            <span className="font-serif text-2xl tracking-[0.34em]">OAKORY</span>
            <button onClick={close} aria-label="Close search" className="flex h-10 w-10 items-center justify-center hover:opacity-60">
              <CloseIcon />
            </button>
          </div>
          <div className="mt-12 flex items-center gap-4 border-b border-oak-ivory/30 pb-4 focus-within:border-oak-beige">
            <SearchIcon width={26} height={26} />
            <input
              ref={input}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search shirts, knitwear, jackets…"
              aria-label="Search products"
              className="w-full bg-transparent font-serif text-3xl font-light text-oak-ivory outline-none placeholder:text-oak-ivory/35 md:text-5xl"
            />
          </div>
          {!q.trim() ? (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="text-[0.66rem] uppercase tracking-[0.26em] text-oak-beige">Popular</span>
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => setQ(s)}
                  className="border border-oak-ivory/25 px-4 py-2 text-xs tracking-wider transition-colors duration-500 hover:bg-oak-ivory hover:text-oak-navy"
                >
                  {s}
                </button>
              ))}
            </div>
          ) : results.length === 0 ? (
            <p className="tick mt-10 font-serif text-3xl font-light text-oak-ivory/70">
              No results for “{q}”.
            </p>
          ) : (
            <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {results.map((p, i) => (
                <li key={p.id} className="item-in" style={{ animationDelay: `${i * 60}ms` }}>
                  <button onClick={() => openProduct(p.id)} className="group flex w-full items-center gap-5 text-left">
                    <span className="aspect-[4/5] w-20 shrink-0 overflow-hidden bg-oak-dark">
                      <img src={px(p.gallery[0].id, 160, 200)} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    </span>
                    <span>
                      <span className="block font-serif text-2xl leading-tight transition-colors group-hover:text-oak-beige">{p.name}</span>
                      <span className="mt-1 block text-xs text-oak-ivory/60">{p.category}</span>
                      <span className="mt-1 block text-sm">{formatPrice(p.price)}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Toast ---------------- */
export function Toast() {
  const { toast, dismissToast, setCartOpen, cartCount } = useStore();
  if (!toast) return null;
  const p = toast.productId ? getProduct(toast.productId) : undefined;
  return (
    <div
      key={toast.id}
      role="status"
      className="toast-in fixed bottom-5 left-1/2 z-[90] flex w-[calc(100%-2rem)] max-w-md items-center gap-4 border border-oak-beige/40 bg-oak-navy/95 p-3 pr-5 text-oak-ivory shadow-2xl backdrop-blur-md"
    >
      {p && <img src={px(p.gallery[0].id, 120, 150)} alt="" className="h-14 w-11 shrink-0 object-cover" />}
      <div className="min-w-0 flex-1">
        <p className="text-[0.62rem] uppercase tracking-[0.24em] text-oak-beige">Added to bag · {cartCount} {cartCount === 1 ? "item" : "items"}</p>
        <p className="mt-1 truncate text-xs font-light text-oak-ivory/85">{toast.message}</p>
      </div>
      <button
        onClick={() => {
          dismissToast();
          setCartOpen(true);
        }}
        className="text-link shrink-0 text-[0.64rem] uppercase tracking-[0.2em]"
      >
        View Bag
      </button>
    </div>
  );
}
