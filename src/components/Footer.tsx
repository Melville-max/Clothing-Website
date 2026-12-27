import { useState, type FormEvent } from "react";
import { scrollToTarget } from "@/lib/scroll";
import Button from "./Button";

const shop = [
  { l: "Home", t: "#home" },
  { l: "Shop", t: "#shop" },
  { l: "Collections", t: "#collections" },
  { l: "New Arrivals", t: "#new-season" },
  { l: "About", t: "#about" },
];
const support = ["Contact Us", "Shipping & Returns", "Size Guide", "Care Guide", "Mending Service"];
const social = ["Instagram", "Pinterest", "TikTok", "YouTube"];

const stop = (e: React.MouseEvent) => e.preventDefault();

export default function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return;
    setDone(true);
    setEmail("");
  };

  return (
    <footer className="relative bg-oak-navy text-oak-ivory">
      <div className="mx-auto max-w-[1500px] px-5 pb-10 pt-24 md:px-10 md:pt-32">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#home" onClick={(e) => (e.preventDefault(), scrollToTarget("#home"))} className="font-serif text-5xl font-light tracking-[0.34em]">
              OAKORY
            </a>
            <p className="mt-6 max-w-sm text-sm font-light leading-relaxed text-oak-ivory/70">
              Designed for the art of everyday. Timeless essentials, exceptional comfort, effortless style.
            </p>
            <form onSubmit={submit} className="mt-10 max-w-md" noValidate>
              <label htmlFor="news" className="text-[0.66rem] uppercase tracking-[0.28em] text-oak-beige">
                Join the newsletter
              </label>
              {done ? (
                <p className="tick mt-4 font-serif text-2xl italic text-oak-beige">Thank you — welcome to OAKORY.</p>
              ) : (
                <div className="mt-4 flex flex-col gap-4 sm:flex-row">
                  <input
                    id="news"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="min-w-0 flex-1 border-b border-oak-ivory/30 bg-transparent py-3 text-sm text-oak-ivory outline-none transition-colors duration-500 placeholder:text-oak-ivory/40 focus:border-oak-beige"
                  />
                  <Button type="submit">Subscribe</Button>
                </div>
              )}
            </form>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7 lg:pl-16">
            <div>
              <h3 className="mb-6 text-[0.66rem] uppercase tracking-[0.28em] text-oak-beige">Explore</h3>
              <ul className="space-y-3.5 text-sm font-light text-oak-ivory/80">
                {shop.map((s) => (
                  <li key={s.l}>
                    <a href={s.t} onClick={(e) => (e.preventDefault(), scrollToTarget(s.t))} className="nav-link">
                      {s.l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-6 text-[0.66rem] uppercase tracking-[0.28em] text-oak-beige">Customer Support</h3>
              <ul className="space-y-3.5 text-sm font-light text-oak-ivory/80">
                {support.map((s) => (
                  <li key={s}>
                    <a href="#" onClick={stop} className="nav-link">
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-6 text-[0.66rem] uppercase tracking-[0.28em] text-oak-beige">Social</h3>
              <ul className="space-y-3.5 text-sm font-light text-oak-ivory/80">
                {social.map((s) => (
                  <li key={s}>
                    <a href="#" onClick={stop} className="nav-link">
                      {s} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-24 flex flex-col gap-4 border-t border-oak-ivory/15 pt-8 text-[0.68rem] uppercase tracking-[0.2em] text-oak-ivory/55 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} OAKORY. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" onClick={stop} className="nav-link">
              Privacy Policy
            </a>
            <a href="#" onClick={stop} className="nav-link">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
