import hero from "@/assets/hero-main.jpg.asset.json";
import { MaskHeading, Reveal } from "./reveal";
import { cn } from "@/lib/utils";
import { siteButton } from "./button";

export function Hero() {
  return (
    <section id="home" className="relative min-h-svh overflow-hidden lg:grid lg:grid-cols-12">
      {/* Image: full-bleed on mobile, right half on desktop */}
      <div className="absolute inset-0 lg:relative lg:order-2 lg:col-span-6 lg:h-svh">
        <img
          src={hero.url}
          alt="Long glossy balayage hair at ID Hair and Beauty"
          fetchPriority="high"
          className="hero-zoom h-full w-full object-cover object-[50%_20%]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-espresso/85 via-espresso/25 to-transparent lg:hidden" />
      </div>

      <div className="relative flex min-h-svh flex-col justify-end px-6 pb-14 pt-28 lg:order-1 lg:col-span-6 lg:justify-center lg:px-10 lg:pb-20 lg:px-16">
        <Reveal>
          <p className="eyebrow text-ivory/80 lg:text-muted-foreground">Railway Estate · Townsville</p>
        </Reveal>
        <MaskHeading
          as="h1"
          className="mt-5 text-[3.4rem] leading-[0.98] md:text-[4.6rem] text-ivory lg:text-[5.2rem] lg:text-foreground xl:text-[6.6rem]"
          lines={["Your Hair.", <em key="s">Your Style.</em>, "Your Confidence."]}
        />
        <Reveal delay={450} className="mt-7 max-w-md text-[0.98rem] leading-relaxed text-ivory/85 lg:text-muted-foreground">
          Discover beautiful hair transformations and personalised beauty services at ID Hair and Beauty.
        </Reveal>
        <Reveal delay={600} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <a href="#book" className={cn(siteButton(), "rounded-full bg-ivory text-espresso hover:bg-champagne lg:bg-primary lg:text-primary-foreground lg:hover:bg-primary/85")}>
            Book an Appointment
          </a>
          <a href="#services" className={cn(siteButton({ variant: "outline" }), "rounded-full border-ivory/50 text-ivory hover:border-ivory hover:bg-ivory hover:text-espresso lg:border-foreground/30 lg:text-foreground lg:hover:border-foreground lg:hover:bg-foreground lg:hover:text-background")}>
            Explore Our Services
          </a>
        </Reveal>
        <a href="#welcome" className="absolute bottom-8 left-16 hidden items-center gap-3 text-[0.68rem] uppercase tracking-[0.24em] text-muted-foreground lg:flex">
          <span className="h-px w-10 bg-taupe" /> Scroll
        </a>
      </div>
    </section>
  );
}
