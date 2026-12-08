/**
 * Central business settings for ID Hair and Beauty.
 * Every section reads from here — change details in this file only.
 */

export type Day = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";

export type OpenHours = { open: string; close: string };

/** TODO: CLIENT TO CONFIRM — Wednesday closing time is provisional. */
export const wednesdayClose = "19:00";

export const site = {
  name: "ID Hair and Beauty",
  address: {
    street: "7 Railway Ave",
    locality: "Railway Estate QLD 4810",
    country: "Australia",
  },
  phone: { display: "+61 7 4771 4442", tel: "+61747714442" },
  whatsapp: {
    number: "61747714442",
    message: "Hello ID Hair and Beauty! I'd like to enquire about your services and book an appointment.",
  },
  rating: { score: "5.0", outOf: 5, count: 157 },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=ID+Hair+and+Beauty+7+Railway+Ave+Railway+Estate+QLD+4810",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=7+Railway+Ave%2C+Railway+Estate+QLD+4810%2C+Australia",
  /**
   * TODO: CLIENT TO CONFIRM — salon-specific Kitomba booking URL.
   * Leave empty until supplied; booking buttons then fall back to call / WhatsApp.
   */
  kitombaUrl: "",
  /** 24h "HH:MM" times; null = closed. */
  hours: {
    Monday: null,
    Tuesday: null,
    Wednesday: { open: "09:00", close: wednesdayClose },
    Thursday: { open: "09:00", close: "20:00" },
    Friday: { open: "09:00", close: "20:00" },
    Saturday: { open: "08:00", close: "16:00" },
    Sunday: null,
  } as Record<Day, OpenHours | null>,
  holidayNote: "Opening hours may vary on public holidays. Please contact us for confirmation.",
};

export const days: Day[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function whatsappHref(number = site.whatsapp.number, message = site.whatsapp.message) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** Kitomba URL when configured, otherwise null so callers show call / WhatsApp instead. */
export function onlineBookingHref(url = site.kitombaUrl): string | null {
  const u = url.trim();
  return /^https:\/\//.test(u) ? u : null;
}

function to12h(t: string) {
  const [h = 0, m = 0] = t.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

/** "9:00 AM – 7:00 PM" or "Closed". */
export function formatHours(h: OpenHours | null) {
  return h ? `${to12h(h.open)} – ${to12h(h.close)}` : "Closed";
}

const dayCodes: Record<Day, string> = { Monday: "Mo", Tuesday: "Tu", Wednesday: "We", Thursday: "Th", Friday: "Fr", Saturday: "Sa", Sunday: "Su" };

/** schema.org HairSalon data using confirmed details only. */
export function localBusinessJsonLd() {
  const open = days.filter((d) => site.hours[d] !== null);
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: site.name,
    telephone: site.phone.tel,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: "Railway Estate",
      addressRegion: "QLD",
      postalCode: "4810",
      addressCountry: "AU",
    },
    hasMap: site.mapsUrl,
    aggregateRating: { "@type": "AggregateRating", ratingValue: site.rating.score, bestRating: site.rating.outOf, reviewCount: site.rating.count },
    openingHours: open.map((d) => `${dayCodes[d]} ${site.hours[d]!.open}-${site.hours[d]!.close}`),
  };
}
