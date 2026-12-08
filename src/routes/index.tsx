import { createFileRoute } from "@tanstack/react-router";
import { localBusinessJsonLd } from "@/config/site";
import { Hero } from "@/components/site/Hero";
import { PhotoMarquee } from "@/components/site/PhotoMarquee";
import { Intro } from "@/components/site/Intro";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { Gallery } from "@/components/site/Gallery";
import { WhyUs } from "@/components/site/WhyUs";
import { Reviews } from "@/components/site/Reviews";
import { Booking } from "@/components/site/Booking";
import { Hours } from "@/components/site/Hours";
import { Contact } from "@/components/site/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ID Hair and Beauty — Hair Salon in Railway Estate, Townsville" },
      { name: "description", content: "Discover beautiful hair transformations and personalised beauty services at ID Hair and Beauty, Railway Estate, Townsville." },
      { property: "og:title", content: "ID Hair and Beauty — Railway Estate, Townsville" },
      { property: "og:description", content: "Balayage, colour, blow-dries, bridal hair, curly hair styling and waxing in Railway Estate, Townsville." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(localBusinessJsonLd()) }],
  }),
  component: Index,
});

function Index() {
  return (
    <main id="main" tabIndex={-1} className="outline-hidden">
      <Hero />
      <PhotoMarquee />
      <Intro />
      <About />
      <Services />
      <Gallery />
      <WhyUs />
      <Reviews />
      <Booking />
      <Hours />
      <Contact />
    </main>
  );
}
