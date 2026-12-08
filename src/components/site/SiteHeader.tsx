import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

const pill =
  "btn-lift inline-flex items-center justify-center rounded-full bg-primary px-6 text-[0.72rem] uppercase tracking-[0.2em] text-primary-foreground transition-colors duration-500 hover:bg-primary/85";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 400 && y > last + 4) setHidden(true);
      else if (y < last - 4 || y < 400) setHidden(false);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = navLinks.map((l) => document.querySelector(l.href)).filter((e): e is Element => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50",
        "backdrop-blur-md transition-[background-color,border-color,transform] duration-500 ease-(--ease-editorial)",
        scrolled || open ? "border-b border-border bg-background/85" : "border-b border-transparent bg-background/50",
        hidden && !open && "-translate-y-full",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-5 md:h-20 md:px-10">
        <a href="#home" className="font-serif text-lg tracking-[0.22em] text-foreground md:text-xl" onClick={() => setOpen(false)}>
          ID HAIR <span className="italic tracking-[0.1em]">&amp;</span> BEAUTY
        </a>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href ? "location" : undefined}
              className={cn("link-draw pb-1 text-[0.74rem] uppercase tracking-[0.18em] transition-colors hover:text-foreground", active === l.href ? "link-draw-on text-foreground" : "text-foreground/70")}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#book" className={cn(pill, "hidden h-11 sm:inline-flex")}>Book Now</a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" strokeWidth={1.25} /> : <Menu className="h-5 w-5" strokeWidth={1.25} />}
          </button>
        </div>
      </div>
    </header>

      <div
        className={cn(
          "fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col bg-background px-6 pb-10 pt-6 transition-opacity duration-500 md:top-20 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile" className="flex-1">
          {navLinks.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-baseline justify-between border-b border-border py-4 font-serif text-4xl transition-all duration-700",
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
              )}
              style={{ transitionDelay: open ? `${100 + i * 60}ms` : "0ms" }}
            >
              {l.label}
              <span className="font-sans text-[0.7rem] tracking-[0.2em] text-muted-foreground">0{i + 1}</span>
            </a>
          ))}
        </nav>
        <p className="eyebrow mb-4">Railway Estate · Townsville</p>
        <a href="#book" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className={cn(pill, "h-14 w-full")}>
          Book Now
        </a>
      </div>
    </>
  );
}
