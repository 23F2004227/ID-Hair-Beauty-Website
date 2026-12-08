import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView] as const;
}

/** Subtle fade + slide up when scrolled into view. */
export function Reveal({ className, delay = 0, children }: { className?: string; delay?: number; children: ReactNode }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} data-revealed={inView} className={cn("reveal-fade", className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/** Editorial heading; each line slides up out of a text mask. */
export function MaskHeading({
  as: Tag = "h2",
  lines,
  className,
}: {
  as?: "h1" | "h2" | "h3";
  lines: ReactNode[];
  className?: string;
}) {
  const [ref, inView] = useInView<HTMLHeadingElement>();
  return (
    <Tag ref={ref} className={cn("text-5xl leading-[1.02] md:text-7xl lg:text-8xl", className)}>
      {lines.map((line, i) => (
        <span key={i} className="reveal-mask pb-[0.08em]" data-revealed={inView}>
          <span style={{ transitionDelay: `${i * 110}ms` }}>{line}</span>
        </span>
      ))}
    </Tag>
  );
}

/** Image that wipes in from below with a slow settle. */
export function ImageReveal({
  src,
  alt,
  className,
  imgClassName,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={cn("bg-champagne", className)}>
      <div data-revealed={inView} className="reveal-image h-full w-full">
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={cn("h-full w-full object-cover", imgClassName)}
      />
      </div>
    </div>
  );
}
