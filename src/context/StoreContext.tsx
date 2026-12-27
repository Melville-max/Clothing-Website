import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { getProduct, type Product } from "@/data/products";
import { lockScroll, unlockScroll } from "@/lib/scroll";

export interface CartItem {
  key: string;
  productId: string;
  size: string;
  color: string;
  qty: number;
}

interface Toast {
  id: number;
  message: string;
  productId?: string;
}

interface StoreValue {
  cart: CartItem[];
  wishlist: string[];
  cartCount: number;
  subtotal: number;
  addToCart: (p: Product, opts: { size: string; color: string; qty?: number }) => void;
  updateQty: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (id: string) => void;
  cartOpen: boolean;
  wishlistOpen: boolean;
  searchOpen: boolean;
  activeProductId: string | null;
  setCartOpen: (v: boolean) => void;
  setWishlistOpen: (v: boolean) => void;
  setSearchOpen: (v: boolean) => void;
  openProduct: (id: string) => void;
  closeProduct: () => void;
  toast: Toast | null;
  dismissToast: () => void;
}

const Ctx = createContext<StoreValue | null>(null);

const CART_KEY = "oakory-cart-v1";
const WISH_KEY = "oakory-wishlist-v1";

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() =>
    load<CartItem[]>(CART_KEY, []).filter((i) => getProduct(i.productId)),
  );
  const [wishlist, setWishlist] = useState<string[]>(() => load<string[]>(WISH_KEY, []));
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeProductId, setActiveProductId] = useState<string | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  // Lock page scroll while any overlay is open
  const anyOpen = cartOpen || wishlistOpen || searchOpen || !!activeProductId;
  useEffect(() => {
    if (!anyOpen) return;
    lockScroll();
    return () => unlockScroll();
  }, [anyOpen]);

  const showToast = useCallback((message: string, productId?: string) => {
    window.clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message, productId });
    toastTimer.current = window.setTimeout(() => setToast(null), 3600);
  }, []);

  const addToCart = useCallback<StoreValue["addToCart"]>(
    (p, { size, color, qty = 1 }) => {
      const key = `${p.id}|${size}|${color}`;
      setCart((prev) => {
        const found = prev.find((i) => i.key === key);
        if (found) return prev.map((i) => (i.key === key ? { ...i, qty: Math.min(i.qty + qty, 10) } : i));
        return [...prev, { key, productId: p.id, size, color, qty }];
      });
      showToast(`${p.name} — ${color}, ${size} added to your bag`, p.id);
    },
    [showToast],
  );

  const updateQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev.map((i) => (i.key === key ? { ...i, qty: Math.max(1, Math.min(10, i.qty + delta)) } : i)),
    );
  }, []);
  const removeItem = useCallback((key: string) => setCart((prev) => prev.filter((i) => i.key !== key)), []);
  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((id: string) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const openProduct = useCallback((id: string) => {
    setSearchOpen(false);
    setActiveProductId(id);
  }, []);
  const closeProduct = useCallback(() => setActiveProductId(null), []);
  const dismissToast = useCallback(() => setToast(null), []);

  const cartCount = useMemo(() => cart.reduce((n, i) => n + i.qty, 0), [cart]);
  const subtotal = useMemo(
    () => cart.reduce((sum, i) => sum + (getProduct(i.productId)?.price ?? 0) * i.qty, 0),
    [cart],
  );

  const value: StoreValue = {
    cart,
    wishlist,
    cartCount,
    subtotal,
    addToCart,
    updateQty,
    removeItem,
    clearCart,
    toggleWishlist,
    cartOpen,
    wishlistOpen,
    searchOpen,
    activeProductId,
    setCartOpen,
    setWishlistOpen,
    setSearchOpen,
    openProduct,
    closeProduct,
    toast,
    dismissToast,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore must be used within StoreProvider");
  return v;
}
