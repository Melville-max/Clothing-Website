import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { setLenis } from "@/lib/scroll";
import { StoreProvider } from "@/context/StoreContext";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import EssentialCollection from "@/components/sections/EssentialCollection";
import ModernClassics from "@/components/sections/ModernClassics";
import OuterwearEdit from "@/components/sections/OuterwearEdit";
import NewSeason from "@/components/sections/NewSeason";
import About from "@/components/sections/About";
import Finale from "@/components/sections/Finale";
import Footer from "@/components/Footer";
import ProductModal from "@/components/ProductModal";
import CartDrawer from "@/components/CartDrawer";
import { WishlistDrawer, SearchOverlay, Toast } from "@/components/Panels";

export default function App() {
  // Lenis smooth scroll, driven by GSAP's ticker so ScrollTrigger stays in sync.
  useEffect(() => {
    let lenis: Lenis | null = null;
    let tick: ((t: number) => void) | null = null;

    if (!prefersReducedMotion()) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.95 });
      setLenis(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis!.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // Re-measure once fonts / images settle so pins and offsets stay exact.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    const t = window.setTimeout(refresh, 1200);

    return () => {
      window.clearTimeout(t);
      window.removeEventListener("load", refresh);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  return (
    <StoreProvider>
      <Navbar />
      <main>
        <Hero />
        <EssentialCollection />
        <ModernClassics />
        <OuterwearEdit />
        <NewSeason />
        <About />
        <Finale />
      </main>
      <Footer />
      <ProductModal />
      <CartDrawer />
      <WishlistDrawer />
      <SearchOverlay />
      <Toast />
    </StoreProvider>
  );
}
