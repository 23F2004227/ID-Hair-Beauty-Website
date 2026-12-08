import { Container, Eyebrow, Section } from "./layout";
import { MaskHeading, Reveal } from "./reveal";

const pillars = [
  { title: "Personalised Styling", text: "Every appointment starts with a conversation, so your look is designed around you." },
  { title: "Hair Transformations", text: "From subtle refreshes to striking change, colour and styling that make a difference." },
  { title: "Beauty Services", text: "Hair and beauty under one roof, including smooth, comfortable body waxing." },
  { title: "Customer-Focused Experience", text: "A warm, relaxed space where you are listened to and looked after." },
];

export function WhyUs() {
  return (
    <Section id="why-us" className="bg-champagne">
      <Container>
        <Reveal><Eyebrow>Why Choose Us</Eyebrow></Reveal>
        <MaskHeading className="mt-6 max-w-3xl text-[2.75rem] md:text-6xl" lines={["Thoughtful care,", <em key="b">beautiful results.</em>]} />
        <div className="mt-16 grid border-t border-foreground/15 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 100} className="border-b border-foreground/15 py-10 sm:px-6 lg:border-b-0 lg:border-l lg:first:border-l-0 lg:first:pl-0">
              <span className="eyebrow">0{i + 1}</span>
              <h3 className="mt-6 text-3xl">{p.title}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
