import { services } from "@/content/services";
import { site, whatsappHref } from "@/config/site";
import { navLinks } from "./SiteHeader";
import { Container } from "./layout";

const head = "eyebrow text-ivory/70";
const item = "text-ivory/80 transition-colors hover:text-ivory";

export function Footer() {
  return (
    <footer className="bg-espresso pb-10 pt-20 text-ivory md:pt-28">
      <Container>
        <div className="grid gap-12 border-b border-ivory/15 pb-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <a href="#home" className="font-serif text-2xl tracking-[0.22em]">ID HAIR <span className="italic tracking-[0.1em]">&amp;</span> BEAUTY</a>
            <p className="mt-5 max-w-xs leading-relaxed text-ivory/65">Hair and beauty in Railway Estate, Townsville.</p>
            <a href="#book" className="btn-lift mt-8 inline-flex h-12 items-center rounded-full bg-ivory px-8 text-[0.72rem] uppercase tracking-[0.2em] text-espresso hover:bg-champagne">Book Now</a>
          </div>
          <nav className="md:col-span-2" aria-label="Footer">
            <p className={head}>Explore</p>
            <ul className="mt-5 space-y-3">{navLinks.map((l) => <li key={l.href}><a href={l.href} className={item}>{l.label}</a></li>)}</ul>
          </nav>
          <div className="md:col-span-3">
            <p className={head}>Services</p>
            <ul className="mt-5 space-y-3">{services.map((s) => <li key={s.name}><a href="#services" className={item}>{s.name}</a></li>)}</ul>
          </div>
          <div className="md:col-span-3">
            <p className={head}>Contact</p>
            <address className="mt-5 space-y-3 not-italic">
              <a href={site.directionsUrl} target="_blank" rel="noopener noreferrer" className={`block ${item}`}>{site.address.street}<br />{site.address.locality}</a>
              <a href={`tel:${site.phone.tel}`} className={`block ${item}`}>{site.phone.display}</a>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={`block ${item}`}>WhatsApp</a>
            </address>
          </div>
        </div>
        <p className="pt-8 text-xs tracking-wide text-ivory/70">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
      </Container>
    </footer>
  );
}
