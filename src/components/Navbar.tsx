import { useEffect, useState } from "react";
import { useStore } from "@/context/StoreContext";
import { scrollToTarget } from "@/lib/scroll";
import { BagIcon, CloseIcon, HeartIcon, SearchIcon } from "./Icons";
import { cn } from "@/utils/cn";

const links = [
  { label: "Home", target: "#home" },
  { label: "Shop", target: "#shop" },
  { label: "Collections", target: "#collections" },
  { label: "New Arrivals", target: "#new-season" },
  { label: "About", target: "#about" },
];

export default function Navbar() {
  const { cartCount, wishlist, setCartOpen, setWishlistOpen, setSearchOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (t: string) => {
    setMenu(false);
    // let the mobile menu close before scrolling
    window.setTimeout(() => scrollToTarget(t), menu ? 350 : 0);
  };

  const iconBtn =
    "relative flex h-10 w-10 items-center justify-center text-oak-ivory transition-opacity duration-300 hover:opacity-70";

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled
            ? "bg-oak-navy/85 py-3 shadow-[0_1px_0_rgba(212,196,168,0.12)] backdrop-blur-xl"
            : "bg-gradient-to-b from-oak-navy/50 to-transparent py-6",
        )}
      >
        <nav className="mx-auto flex max-w-[1800px] items-center justify-between px-5 md:px-10" aria-label="Primary">
          <a
            href="#home"
            onClick={(e) => (e.preventDefault(), go("#home"))}
            className="font-serif text-[1.65rem] font-medium tracking-[0.34em] text-oak-ivory md:text-[1.9rem]"
            aria-label="OAKORY — home"
          >
            OAKORY
          </a>

          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-10 lg:flex">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.target}
                  onClick={(e) => (e.preventDefault(), go(l.target))}
                  className="nav-link text-[0.7rem] font-medium uppercase tracking-[0.24em] text-oak-ivory"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1 md:gap-2">
            <button className={iconBtn} aria-label="Search" onClick={() => setSearchOpen(true)}>
              <SearchIcon />
            </button>
            <button className={iconBtn} aria-label={`Wishlist (${wishlist.length})`} onClick={() => setWishlistOpen(true)}>
              <HeartIcon />
              {wishlist.length > 0 && <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-oak-beige" />}
            </button>
            <button className={iconBtn} aria-label={`Shopping bag, ${cartCount} items`} onClick={() => setCartOpen(true)}>
              <BagIcon />
              <span
                key={cartCount}
                className={cn(
                  "absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-oak-beige px-1 text-[0.62rem] font-semibold leading-none text-oak-navy transition-opacity",
                  cartCount > 0 ? "bump opacity-100" : "opacity-0",
                )}
              >
                {cartCount}
              </span>
            </button>
            <button
              className={cn(iconBtn, "lg:hidden")}
              aria-label={menu ? "Close menu" : "Open menu"}
              onClick={() => setMenu((m) => !m)}
            >
              {menu ? (
                <CloseIcon />
              ) : (
                <span className="flex w-5 flex-col gap-1.5">
                  <span className="h-px w-full bg-current" />
                  <span className="h-px w-3/5 self-end bg-current" />
                </span>
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 flex flex-col justify-center bg-oak-navy px-8 transition-[clip-path] duration-[800ms] ease-[cubic-bezier(0.65,0,0.35,1)] lg:hidden",
          menu ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_100%_0)]",
        )}
        aria-hidden={!menu}
      >
        <ul className="space-y-5">
          {links.map((l, i) => (
            <li key={l.label} className="overflow-hidden">
              <a
                href={l.target}
                tabIndex={menu ? 0 : -1}
                onClick={(e) => (e.preventDefault(), go(l.target))}
                className="block font-serif text-5xl text-oak-ivory transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: menu ? "translateY(0)" : "translateY(110%)",
                  transitionDelay: menu ? `${250 + i * 70}ms` : "0ms",
                }}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-14 text-[0.65rem] uppercase tracking-[0.3em] text-oak-beige/70">
          Timeless essentials. Exceptional comfort.
        </p>
      </div>
    </>
  );
}
