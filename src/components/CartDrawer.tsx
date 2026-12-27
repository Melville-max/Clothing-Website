import { useEffect, useState } from "react";
import { formatPrice, getProduct, px } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { usePresence } from "@/hooks/usePresence";
import { scrollToTarget } from "@/lib/scroll";
import Button from "./Button";
import { BagIcon, CloseIcon, MinusIcon, PlusIcon } from "./Icons";
import { cn } from "@/utils/cn";

const FREE_SHIPPING = 250;

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateQty, removeItem, subtotal, cartCount, clearCart, openProduct } = useStore();
  const { mounted, shown } = usePresence(cartOpen, 750);
  const [order, setOrder] = useState<string | null>(null);

  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setCartOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cartOpen, setCartOpen]);

  useEffect(() => {
    if (!cartOpen) {
      const t = window.setTimeout(() => setOrder(null), 800);
      return () => window.clearTimeout(t);
    }
  }, [cartOpen]);

  if (!mounted) return null;

  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : 15;
  const total = subtotal + shipping;
  const remaining = Math.max(0, FREE_SHIPPING - subtotal);
  const close = () => setCartOpen(false);

  const checkout = () => {
    setOrder(`OAK-${Math.floor(100000 + Math.random() * 899999)}`);
    clearCart();
  };

  const continueShopping = () => {
    close();
    window.setTimeout(() => scrollToTarget("#shop"), 400);
  };

  return (
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <div
        onClick={close}
        className={cn("absolute inset-0 bg-oak-navy/70 backdrop-blur-sm transition-opacity duration-700", shown ? "opacity-100" : "opacity-0")}
      />
      <aside
        className={cn(
          "absolute inset-y-0 right-0 flex w-full max-w-[480px] flex-col bg-oak-navy text-oak-ivory shadow-[-30px_0_80px_rgba(0,0,0,0.35)] transition-transform duration-[750ms] ease-[cubic-bezier(0.65,0,0.35,1)]",
          shown ? "translate-x-0" : "translate-x-full",
        )}
      >
        <header className="flex items-center justify-between border-b border-oak-ivory/15 px-6 py-6 md:px-8">
          <h2 className="font-serif text-3xl font-light">
            Your Bag <span className="text-oak-beige">({cartCount})</span>
          </h2>
          <button onClick={close} aria-label="Close bag" className="flex h-10 w-10 items-center justify-center transition-opacity hover:opacity-60">
            <CloseIcon />
          </button>
        </header>

        {order ? (
          <div className="tick flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-oak-beige text-2xl text-oak-beige">✓</div>
            <h3 className="mt-8 font-serif text-4xl font-light">Thank you.</h3>
            <p className="mt-3 text-sm font-light text-oak-ivory/70">
              Your order <span className="text-oak-beige">{order}</span> is confirmed. A receipt is on its way.
            </p>
            <div className="mt-10">
              <Button onClick={continueShopping}>Continue Shopping</Button>
            </div>
          </div>
        ) : cart.length === 0 ? (
          <div className="tick flex flex-1 flex-col items-center justify-center px-8 text-center">
            <BagIcon width={44} height={44} className="text-oak-beige/70" strokeWidth={0.8} />
            <h3 className="mt-8 font-serif text-4xl font-light">Your bag is empty.</h3>
            <p className="mt-3 max-w-xs text-sm font-light leading-relaxed text-oak-ivory/65">
              Timeless essentials are waiting. Begin with a piece you will wear for years.
            </p>
            <div className="mt-10">
              <Button onClick={continueShopping}>Discover More</Button>
            </div>
          </div>
        ) : (
          <>
            <div className="border-b border-oak-ivory/10 px-6 py-4 md:px-8">
              <p className="text-[0.68rem] uppercase tracking-[0.2em] text-oak-ivory/70">
                {remaining > 0 ? (
                  <>
                    You are <span className="text-oak-beige">{formatPrice(remaining)}</span> away from complimentary shipping
                  </>
                ) : (
                  <span className="text-oak-beige">You've unlocked complimentary shipping</span>
                )}
              </p>
              <div className="mt-3 h-px w-full bg-oak-ivory/15">
                <div
                  className="h-px bg-oak-beige transition-[width] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING) * 100)}%` }}
                />
              </div>
            </div>

            <ul data-lenis-prevent className="thin-scroll flex-1 divide-y divide-oak-ivory/10 overflow-y-auto px-6 md:px-8">
              {cart.map((item) => {
                const p = getProduct(item.productId)!;
                const swatch = p.colors.find((c) => c.name === item.color)?.hex;
                return (
                  <li key={item.key} className="item-in flex gap-5 py-6">
                    <button onClick={() => (close(), openProduct(p.id))} className="aspect-[4/5] w-24 shrink-0 overflow-hidden bg-oak-dark" aria-label={`View ${p.name}`}>
                      <img src={px(p.gallery[0].id, 200, 250)} alt={p.name} className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
                    </button>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-serif text-xl leading-tight">{p.name}</h3>
                          <p className="mt-1.5 flex items-center gap-2 text-xs font-light text-oak-ivory/65">
                            <span className="inline-block h-3 w-3 rounded-full border border-oak-ivory/30" style={{ background: swatch }} />
                            {item.color} · Size {item.size}
                          </p>
                        </div>
                        <span key={item.qty} className="tick shrink-0 text-sm">
                          {formatPrice(p.price * item.qty)}
                        </span>
                      </div>
                      <div className="mt-auto flex items-end justify-between pt-4">
                        <div className="flex items-center border border-oak-ivory/25">
                          <button
                            onClick={() => updateQty(item.key, -1)}
                            disabled={item.qty <= 1}
                            aria-label="Decrease quantity"
                            className="flex h-9 w-9 items-center justify-center transition-colors hover:bg-oak-ivory/10 disabled:opacity-30"
                          >
                            <MinusIcon width={13} height={13} />
                          </button>
                          <span key={item.qty} className="tick w-7 text-center text-sm">
                            {item.qty}
                          </span>
                          <button
                            onClick={() => updateQty(item.key, 1)}
                            disabled={item.qty >= 10}
                            aria-label="Increase quantity"
                            className="flex h-9 w-9 items-center justify-center transition-colors hover:bg-oak-ivory/10 disabled:opacity-30"
                          >
                            <PlusIcon width={13} height={13} />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.key)}
                          className="text-link text-[0.64rem] uppercase tracking-[0.22em] text-oak-ivory/60 hover:text-oak-ivory"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <footer className="border-t border-oak-ivory/15 px-6 py-6 md:px-8">
              <dl className="space-y-2.5 text-sm font-light">
                <div className="flex justify-between text-oak-ivory/75">
                  <dt>Subtotal</dt>
                  <dd key={subtotal} className="tick">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between text-oak-ivory/75">
                  <dt>Shipping</dt>
                  <dd>{shipping === 0 ? "Complimentary" : formatPrice(shipping)}</dd>
                </div>
                <div className="flex items-baseline justify-between border-t border-oak-ivory/15 pt-4">
                  <dt className="text-[0.7rem] uppercase tracking-[0.24em]">Total</dt>
                  <dd key={total} className="tick font-serif text-3xl">{formatPrice(total)}</dd>
                </div>
              </dl>
              <div className="mt-6 grid gap-3">
                <Button full onClick={checkout}>Checkout</Button>
                <button
                  onClick={continueShopping}
                  className="text-link mx-auto text-[0.66rem] uppercase tracking-[0.22em] text-oak-ivory/70 hover:text-oak-ivory"
                >
                  Continue Shopping
                </button>
              </div>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
