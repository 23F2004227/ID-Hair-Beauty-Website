import balayage from "@/assets/balayage.jpg.asset.json";
import { Container, Eyebrow, Section } from "./layout";
import { ImageReveal, MaskHeading, Reveal } from "./reveal";
import { ButtonLink } from "./button";

export function Intro() {
  return (
    <Section id="welcome">
      <Container className="grid items-center gap-14 md:grid-cols-12 md:gap-10">
        <ImageReveal
          src={balayage.url}
          alt="Natural balayage colour by ID Hair and Beauty"
          className="aspect-[4/5] md:col-span-5"
        />
        <div className="md:col-span-6 md:col-start-7">
          <Reveal><Eyebrow>Welcome to ID Hair and Beauty</Eyebrow></Reveal>
          <MaskHeading className="mt-6 text-[2.75rem] md:text-6xl lg:text-7xl" lines={["Considered hair,", <em key="c">crafted for you.</em>]} />
          <Reveal delay={200} className="mt-8 max-w-lg space-y-5 leading-relaxed text-muted-foreground">
            <p>
              Tucked away in Railway Estate, Townsville, ID Hair and Beauty is an established salon where every
              appointment begins with listening.
            </p>
            <p>
              From soft, natural balayage to polished blow-dries and bridal styling, we tailor each service to your
              hair, your lifestyle and the way you want to feel.
            </p>
          </Reveal>
          <Reveal delay={350} className="mt-10 flex items-center gap-8 border-t border-border pt-8">
            <ButtonLink href="#services" variant="link">Explore our services</ButtonLink>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
