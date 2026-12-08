import { onlineBookingHref, site, whatsappHref } from "@/config/site";
import { Container, Section } from "./layout";
import { MaskHeading, Reveal } from "./reveal";

const pillLight = "btn-lift inline-flex h-14 items-center justify-center rounded-full bg-ivory px-10 text-[0.75rem] uppercase tracking-[0.2em] text-espresso transition-colors duration-500 hover:bg-champagne";
const pillOutline = "btn-lift inline-flex h-14 items-center justify-center rounded-full border border-ivory/40 px-10 text-[0.75rem] uppercase tracking-[0.2em] text-ivory transition-colors duration-500 hover:border-ivory hover:bg-ivory hover:text-espresso";

export function BookingActions({ light = true }: { light?: boolean }) {
  const online = onlineBookingHref();
  const a = light ? pillLight : "btn-lift inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-[0.72rem] uppercase tracking-[0.2em] text-primary-foreground hover:bg-primary/85";
  const b = light ? pillOutline : "btn-lift inline-flex h-12 items-center justify-center rounded-full border border-foreground/30 px-8 text-[0.72rem] uppercase tracking-[0.2em] hover:border-foreground";
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      {online ? (
        <a href={online} target="_blank" rel="noopener noreferrer" className={a}>Book Online</a>
      ) : (
        <a href={`tel:${site.phone.tel}`} className={a}>Call to Book</a>
      )}
      <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={b}>WhatsApp Us</a>
    </div>
  );
}

export function Booking() {
  return (
    <Section id="book" className="bg-espresso text-ivory">
      <Container className="grid items-end gap-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="eyebrow text-ivory/60">Appointments</p>
          <MaskHeading className="mt-6 text-[2.75rem] text-ivory md:text-6xl lg:text-7xl" lines={["Book Your", <em key="a">Appointment.</em>]} />
        </div>
        <Reveal delay={200} className="md:col-span-5">
          <p className="mb-8 max-w-md leading-relaxed text-ivory/75">
            Ready for your next visit? Reach out and we'll find a time that suits you.
          </p>
          <BookingActions />
        </Reveal>
      </Container>
    </Section>
  );
}
