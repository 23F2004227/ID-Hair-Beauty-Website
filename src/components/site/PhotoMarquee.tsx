import { useState } from "react";
import { Pause, Play } from "lucide-react";
import hero from "@/assets/hero-main.jpg.asset.json";
import balayage from "@/assets/balayage.jpg.asset.json";
import blowdry from "@/assets/blowdry.jpg.asset.json";
import bridal from "@/assets/bridal-hair.jpg.asset.json";
import curly from "@/assets/curly-hair.jpg.asset.json";
import colour from "@/assets/hair-colour.jpg.asset.json";
import interior from "@/assets/salon-interior.jpg.asset.json";
import stylist from "@/assets/stylist.jpg.asset.json";
import g1 from "@/assets/gallery-01.jpg.asset.json";
import g2 from "@/assets/gallery-02.jpg.asset.json";
import g3 from "@/assets/gallery-03.jpg.asset.json";

type Slide = { src: string; alt: string; wide?: boolean };
const slides: Slide[] = [
  { src: balayage.url, alt: "Balayage transformation" },
  { src: interior.url, alt: "Inside the ID Hair and Beauty salon", wide: true },
  { src: blowdry.url, alt: "Voluminous blow-dry" },
  { src: g2.url, alt: "Honey-blonde balayage waves" },
  { src: stylist.url, alt: "Stylist blow-drying a client's hair", wide: true },
  { src: bridal.url, alt: "Bridal updo with pearl accessory" },
  { src: curly.url, alt: "Defined curly hair" },
  { src: g1.url, alt: "Glossy hair texture close-up", wide: true },
  { src: colour.url, alt: "Rich copper hair colour" },
  { src: g3.url, alt: "Blonde balayage styled in the salon" },
  { src: hero.url, alt: "Long glossy balayage hair", wide: true },
];

function Track({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="marquee-set flex shrink-0 gap-4 pr-4 md:gap-6 md:pr-6" aria-hidden={hidden || undefined}>
      {slides.map((s) => (
        <li key={s.src} className="shrink-0">
          <img
            src={s.src}
            alt={hidden ? "" : s.alt}
            loading="lazy"
            decoding="async"
            width={s.wide ? 480 : 300}
            height={380}
            className={`h-56 rounded-sm bg-champagne object-cover md:h-80 lg:h-[23rem] ${s.wide ? "w-80 md:w-[28rem] lg:w-[34rem]" : "w-44 md:w-64 lg:w-72"}`}
          />
        </li>
      ))}
    </ul>
  );
}

export function PhotoMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section aria-label="Salon photo showcase" className="relative overflow-hidden bg-background py-14 md:py-20">
      <div
        tabIndex={0}
        aria-label="Scrolling salon photos. Focus to pause."
        className="marquee focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        data-paused={paused}
      >
        <div className="marquee-track flex w-max">
          <Track />
          <Track hidden />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-linear-to-r from-background to-transparent md:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-linear-to-l from-background to-transparent md:w-32" />
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? "Play photo slideshow" : "Pause photo slideshow"}
        className="marquee-toggle absolute bottom-4 right-6 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/80 text-foreground backdrop-blur-sm transition-colors hover:bg-champagne md:bottom-6 md:right-10"
      >
        {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
      </button>
    </section>
  );
}
