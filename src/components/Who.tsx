import { who } from "@/content";
import { Container, Label } from "./Container";
import { Reveal } from "./Reveal";
import { SplitReveal } from "./SplitReveal";

/** Who is building Vinea: a real photo beside the founder's own words. */
export function Who() {
  return (
    <section id={who.id} aria-labelledby={`${who.id}-heading`} className="section">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
          <Reveal className="mx-auto w-full max-w-[22rem] md:max-w-none">
            <figure data-glow className="card m-0 p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={who.photo.src}
                alt={who.photo.alt}
                width={who.photo.width}
                height={who.photo.height}
                loading="lazy"
                className="block h-auto w-full rounded-[0.8rem]"
              />
            </figure>
          </Reveal>
          <div>
            <Reveal>
              <Label>{who.eyebrow}</Label>
            </Reveal>
            <SplitReveal id={`${who.id}-heading`} className="t-h2 mt-7 mb-0 max-w-[16ch]">
              {who.heading}
            </SplitReveal>
            <Reveal stagger className="mt-8 flex flex-col gap-5">
              {who.paragraphs.map((paragraph) => (
                <p key={paragraph} className="m-0 max-w-[38rem] leading-relaxed text-pretty text-muted">
                  {paragraph}
                </p>
              ))}
            </Reveal>
            <Reveal as="ul" stagger className="m-0 mt-8 flex list-none flex-wrap gap-2.5 p-0">
              {who.facts.map((fact) => (
                <li key={fact} className="chip">
                  {fact}
                </li>
              ))}
            </Reveal>
            <p className="t-mono mt-8 mb-0 flex flex-wrap gap-x-7 gap-y-3 text-muted">
              {who.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="link-line"
                >
                  {link.label}
                </a>
              ))}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
