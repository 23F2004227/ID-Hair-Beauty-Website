import interior from "@/assets/salon-interior.jpg.asset.json";
import { days, formatHours, site } from "@/config/site";
import { ButtonLink } from "./button";
import { Container, Eyebrow, Section } from "./layout";
import { ImageReveal, MaskHeading, Reveal } from "./reveal";

export function Hours() {
  return (
    <Section id="hours" className="bg-beige/40">
      <Container className="grid items-center gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <ImageReveal src={interior.url} alt="Inside the ID Hair and Beauty salon" className="aspect-[4/5] w-full" />
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <Reveal><Eyebrow>Opening Hours</Eyebrow></Reveal>
          <MaskHeading className="mt-6 text-[2.75rem] md:text-6xl" lines={["Plan Your", <em key="v">Visit.</em>]} />
          <Reveal delay={150}>
            <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
              We look forward to welcoming you to {site.name}.
            </p>
            <ul className="mt-10 border-t border-border">
              {days.map((d) => {
                const h = site.hours[d];
                return (
                  <li key={d} className="flex justify-between gap-4 border-b border-border py-4">
                    <span className={h ? "" : "text-muted-foreground"}>{d}</span>
                    <span className={h ? "tabular-nums" : "text-muted-foreground"}>{formatHours(h)}</span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{site.holidayNote}</p>
            <ButtonLink href="#book" className="mt-10 rounded-full">Book an Appointment</ButtonLink>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
