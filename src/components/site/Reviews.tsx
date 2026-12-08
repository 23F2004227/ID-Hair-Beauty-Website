import { Star } from "lucide-react";
import { site } from "@/config/site";
import { Container, Eyebrow, Section } from "./layout";
import { MaskHeading, Reveal } from "./reveal";

export function Reviews() {
  return (
    <Section id="reviews">
      <Container className="text-center">
        <Reveal><Eyebrow>Reviews</Eyebrow></Reveal>
        <MaskHeading className="mx-auto mt-6 text-[2.75rem] md:text-6xl" lines={["Loved by", <em key="t">Townsville.</em>]} />
        <Reveal delay={200} className="mx-auto mt-14 max-w-xl border-y border-border py-14">
          <p className="font-serif text-7xl leading-none md:text-8xl">
            {site.rating.score}<span className="text-4xl text-muted-foreground md:text-5xl"> / {site.rating.outOf}</span>
          </p>
          <div role="img" className="mt-6 flex justify-center gap-1.5" aria-label={`${site.rating.score} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-foreground text-foreground" strokeWidth={1} />
            ))}
          </div>
          <p className="eyebrow mt-6">Based on {site.rating.count} Google Reviews</p>
        </Reveal>
        <Reveal delay={300} className="mt-10">
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-draw inline-block pb-1 text-[0.72rem] uppercase tracking-[0.2em]">
            Read our reviews on Google
          </a>
        </Reveal>
      </Container>
    </Section>
  );
}
