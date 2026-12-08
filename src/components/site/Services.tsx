import { services } from "@/content/services";
import { cn } from "@/lib/utils";
import { Container, Eyebrow, Section } from "./layout";
import { ImageReveal, MaskHeading, Reveal } from "./reveal";

export function Services() {
  return (
    <Section id="services" className="bg-card">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal><Eyebrow>Our Services</Eyebrow></Reveal>
            <MaskHeading className="mt-6 text-[2.75rem] md:text-6xl" lines={["Crafted for", <em key="e">every look.</em>]} />
          </div>
          <Reveal delay={150} className="max-w-sm leading-relaxed text-muted-foreground">
            From everyday polish to once-in-a-lifetime moments, explore the hair and beauty services we offer.
          </Reveal>
        </div>
        <div className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 md:mt-24">
          {services.map((s, i) => (
            <Reveal key={s.name} delay={(i % 3) * 120} className={cn(i % 3 === 1 && "lg:translate-y-16")}>
              <article className="group">
                <ImageReveal src={s.image} alt={s.alt} className="hover-zoom aspect-[4/5]" />
                <div className="mt-6 flex items-baseline gap-4">
                  <span className="eyebrow">0{i + 1}</span>
                  <h3 className="text-3xl md:text-4xl"><span className="title-draw">{s.name}</span></h3>
                </div>
                <p className="mt-3 leading-relaxed text-muted-foreground">{s.description}</p>
                <a href="#book" className="link-draw mt-5 inline-block pb-1 text-[0.72rem] uppercase tracking-[0.2em]">
                  Enquire / Book
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
