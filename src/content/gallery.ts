import g1 from "@/assets/gallery-01.jpg.asset.json";
import g2 from "@/assets/gallery-02.jpg.asset.json";
import g3 from "@/assets/gallery-03.jpg.asset.json";

/** Add new salon photos here; the gallery layout repeats its pattern automatically. */
export type GalleryImage = { src: string; alt: string; caption: string };

export const gallery: GalleryImage[] = [
  { src: g1.url, alt: "Close-up of hair texture and colour", caption: "Texture & Shine" },
  { src: g2.url, alt: "Hair colour and style transformation", caption: "Colour Story" },
  { src: g3.url, alt: "Styled hair by ID Hair and Beauty", caption: "Signature Styling" },
];
