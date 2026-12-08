import { describe, expect, it } from "vitest";
import { formatHours, onlineBookingHref, site, whatsappHref } from "@/config/site";

describe("site config", () => {
  it("builds a wa.me link with the international number and encoded message", () => {
    const href = whatsappHref("61747714442", "Hello ID Hair and Beauty! I'd like to book.");
    expect(href).toBe("https://wa.me/61747714442?text=Hello%20ID%20Hair%20and%20Beauty!%20I'd%20like%20to%20book.");
  });
  it("has no online booking link until a Kitomba URL is set", () => {
    expect(onlineBookingHref("")).toBeNull();
  });
  it("uses the Kitomba URL once configured", () => {
    expect(onlineBookingHref("https://bookings.kitomba.com/example")).toBe("https://bookings.kitomba.com/example");
  });
  it("lists closed days and formatted hours", () => {
    expect(formatHours(site.hours.Monday)).toBe("Closed");
    expect(formatHours(site.hours.Sunday)).toBe("Closed");
    expect(formatHours(site.hours.Wednesday)).toBe("9:00 AM – 7:00 PM");
    expect(formatHours(site.hours.Thursday)).toBe("9:00 AM – 8:00 PM");
    expect(formatHours(site.hours.Saturday)).toBe("8:00 AM – 4:00 PM");
  });
});

import { localBusinessJsonLd } from "@/config/site";
describe("structured data", () => {
  it("includes the weekly opening hours", () => {
    const d = localBusinessJsonLd();
    expect(d.telephone).toBe("+61747714442");
    expect(d.address.postalCode).toBe("4810");
    expect(d.aggregateRating.reviewCount).toBe(157);
    expect(d.openingHours).toEqual(["We 09:00-19:00", "Th 09:00-20:00", "Fr 09:00-20:00", "Sa 08:00-16:00"]);
  });
});
