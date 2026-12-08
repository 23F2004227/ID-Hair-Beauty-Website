import { days, formatHours, site, whatsappHref } from "@/config/site";
import { Container, Eyebrow, Section } from "./layout";
import { MaskHeading, Reveal } from "./reveal";
import { BookingActions } from "./Booking";

const link = "link-draw pb-0.5";

export function Contact() {
  return (
    <Section id="contact">
      <Container>
        <Reveal><Eyebrow>Contact</Eyebrow></Reveal>
        <MaskHeading className="mt-6 text-[2.75rem] md:text-6xl" lines={["Visit", <em key="v">the salon.</em>]} />
        <div className="mt-16 grid gap-16 md:grid-cols-2 md:gap-10">
          <Reveal className="space-y-10">
            <div>
              <p className="eyebrow">{site.name}</p>
              <address className="mt-4 font-serif text-3xl not-italic leading-snug">
                {site.address.street}<br />{site.address.locality}<br />{site.address.country}
              </address>
              <a href={site.directionsUrl} target="_blank" rel="noopener noreferrer" className={`mt-5 inline-block text-[0.72rem] uppercase tracking-[0.2em] ${link}`}>
                Get Directions
              </a>
            </div>
            <dl className="grid gap-6 border-t border-border pt-8 sm:grid-cols-2">
              <div>
                <dt className="eyebrow">Phone</dt>
                <dd className="mt-2 text-lg"><a href={`tel:${site.phone.tel}`} className={link}>{site.phone.display}</a></dd>
              </div>
              <div>
                <dt className="eyebrow">WhatsApp</dt>
                <dd className="mt-2 text-lg"><a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={link}>Message us</a></dd>
              </div>
            </dl>
            <BookingActions light={false} />
          </Reveal>
          <Reveal delay={150} className="bg-card p-8 md:p-12">
            <h3 className="text-3xl">Opening Hours</h3>
            <ul className="mt-8">
              {days.map((d) => (
                <li key={d} className="flex justify-between gap-4 border-b border-border py-3.5 last:border-0">
                  <span>{d}</span>
                  <span className={site.hours[d] ? "" : "text-muted-foreground"}>{formatHours(site.hours[d])}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm leading-relaxed text-muted-foreground">{site.holidayNote}</p>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
