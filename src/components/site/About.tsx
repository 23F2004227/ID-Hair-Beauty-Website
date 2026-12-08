import interior from "@/assets/salon-interior.jpg.asset.json";
import stylist from "@/assets/stylist.jpg.asset.json";
import { Container, Eyebrow, Section } from "./layout";
import { ImageReveal, MaskHeading, Reveal } from "./reveal";

export function About() {
  return (
    <Section id="about" className="border-t border-border">
      <Container className="grid items-center gap-16 md:grid-cols-12 md:gap-10">
        <div className="relative pb-16 md:col-span-7 md:pb-24">
          <ImageReveal src={interior.url} alt="Inside the ID Hair and Beauty salon" className="aspect-[4/3] w-[88%]" />
          <ImageReveal
            src={stylist.url}
            alt="Hairstylist working on a client's hair"
            className="absolute bottom-0 right-0 aspect-[3/4] w-[42%] border-8 border-background"
          />
        </div>
        <div className="md:col-span-5">
          <Reveal><Eyebrow>About Us</Eyebrow></Reveal>
          <MaskHeading className="mt-6 text-[2.75rem] md:text-6xl" lines={["Beauty Begins", <em key="w">With Confidence.</em>]} />
          <Reveal delay={200} className="mt-8 space-y-5 leading-relaxed text-muted-foreground">
            <p>
              ID Hair and Beauty is a hairdresser and beauty salon in Railway Estate, Townsville, offering a warm,
              welcoming space to relax and be looked after.
            </p>
            <p>
              Whether you are after a fresh colour, a polished finish or a little time for yourself, every visit is
              shaped around your hair, your style and how you want to feel when you leave.
            </p>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
