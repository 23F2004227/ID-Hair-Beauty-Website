import balayage from "@/assets/balayage.jpg.asset.json";
import blowdry from "@/assets/blowdry.jpg.asset.json";
import waxing from "@/assets/waxing.jpg.asset.json";
import bridal from "@/assets/bridal-hair.jpg.asset.json";
import curly from "@/assets/curly-hair.jpg.asset.json";
import colour from "@/assets/hair-colour.jpg.asset.json";

export type Service = { name: string; description: string; image: string; alt: string };

export const services: Service[] = [
  { name: "Balayage", description: "Soft, hand-painted colour that melts naturally from root to end for a sun-kissed, low-maintenance finish.", image: balayage.url, alt: "Natural blonde balayage" },
  { name: "Blow Dry", description: "Smooth, glossy and full of movement. A polished blow-dry that lasts from morning to evening.", image: blowdry.url, alt: "Smooth voluminous blow-dry" },
  { name: "Body Waxing", description: "Gentle, thorough waxing in a calm and comfortable setting, leaving skin smooth and refreshed.", image: waxing.url, alt: "Smooth skin after waxing" },
  { name: "Bridal Hair", description: "Elegant wedding styling designed around you, your dress and the feeling you want on the day.", image: bridal.url, alt: "Elegant bridal hairstyle" },
  { name: "Curly Hair Styling", description: "Cutting and styling that respects your natural texture for defined, healthy, bouncy curls.", image: curly.url, alt: "Defined healthy curls" },
  { name: "Hair Colouring", description: "Rich, dimensional colour, from subtle refreshes to beautiful transformations, tailored to your tone.", image: colour.url, alt: "Dimensional hair colour" },
];
