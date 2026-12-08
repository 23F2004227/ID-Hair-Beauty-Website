import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { gallery } from "@/content/gallery";
import { cn } from "@/lib/utils";
import { Container, Eyebrow, Section } from "./layout";
import { ImageReveal, MaskHeading, Reveal } from "./reveal";

// Repeating magazine pattern: tall, wide, square, ...
const pattern = [
  "md:col-span-5 md:row-span-2 aspect-[3/4] md:aspect-auto",
  "md:col-span-7 aspect-[4/3] md:aspect-[16/10]",
  "md:col-span-7 aspect-square md:aspect-[16/10]",
];

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <Section id="gallery">
      <Container>
        <div className="text-center">
          <Reveal><Eyebrow>Gallery</Eyebrow></Reveal>
          <MaskHeading className="mx-auto mt-6 text-[2.75rem] md:text-6xl" lines={[<em key="g">The work,</em>, "up close."]} />
        </div>
        <div className="mt-16 grid gap-4 md:mt-20 md:grid-cols-12 md:gap-6">
          {gallery.map((img, i) => (
            <Reveal key={img.src} delay={(i % 3) * 120} className={cn("h-full", pattern[i % pattern.length])}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                className="group relative block h-full w-full overflow-hidden bg-champagne focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                aria-label={`Enlarge photo: ${img.caption}`}
              >
                <ImageReveal src={img.src} alt={img.alt} className="hover-zoom h-full w-full" />
                <span className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-linear-to-t from-espresso/60 to-transparent p-6 text-left text-[0.72rem] uppercase tracking-[0.2em] text-ivory opacity-0 transition-opacity duration-700 group-hover:opacity-100">
                  <span className="h-px w-8 bg-ivory/70" /> {img.caption}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </Container>
      {index !== null && <Lightbox index={index} setIndex={setIndex} />}
    </Section>
  );
}

function Lightbox({ index, setIndex }: { index: number; setIndex: (i: number | null) => void }) {
  const n = gallery.length;
  const img = gallery[index];
  const go = useCallback((d: number) => setIndex((index + d + n) % n), [index, n, setIndex]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => setShown(true));
    return () => {
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, setIndex]);

  if (!img) return null;
  const nav = "absolute top-1/2 -translate-y-1/2 inline-flex h-12 w-12 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:bg-ivory hover:text-espresso";

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className={cn("fixed inset-0 z-[60] flex items-center justify-center bg-espresso/95 transition-opacity duration-500", shown ? "opacity-100" : "opacity-0")}
      onClick={() => setIndex(null)}
      onTouchStart={(e) => (touchX.current = e.touches[0]?.clientX ?? null)}
      onTouchEnd={(e) => {
        const start = touchX.current;
        const end = e.changedTouches[0]?.clientX;
        if (start != null && end != null && Math.abs(end - start) > 50) go(end < start ? 1 : -1);
      }}
    >
      <figure className="flex max-h-full flex-col items-center px-4" onClick={(e) => e.stopPropagation()}>
        <img key={img.src} src={img.src} alt={img.alt} className="lightbox-img max-h-[80svh] max-w-[90vw] object-contain" />
        <figcaption className="mt-5 text-[0.72rem] uppercase tracking-[0.2em] text-ivory/80">
          {img.caption} · {index + 1} / {n}
        </figcaption>
      </figure>
      <button ref={closeRef} type="button" aria-label="Close" onClick={() => setIndex(null)} className="absolute right-5 top-5 inline-flex h-12 w-12 items-center justify-center rounded-full text-ivory hover:bg-ivory/10">
        <X className="h-6 w-6" strokeWidth={1.25} />
      </button>
      {n > 1 && (
        <>
          <button type="button" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); go(-1); }} className={cn(nav, "left-4 md:left-8")}>
            <ChevronLeft className="h-5 w-5" strokeWidth={1.25} />
          </button>
          <button type="button" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); go(1); }} className={cn(nav, "right-4 md:right-8")}>
            <ChevronRight className="h-5 w-5" strokeWidth={1.25} />
          </button>
        </>
      )}
    </div>,
    document.body,
  );
}
