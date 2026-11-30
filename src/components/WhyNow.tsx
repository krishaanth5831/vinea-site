import { whyNow } from "@/content";
import { Container, Label } from "./Container";
import { Reveal } from "./Reveal";

/** Why this can be built now: two sentences, no picture, straight after the hero. */
export function WhyNow() {
  return (
    <section id={whyNow.id} aria-label={whyNow.eyebrow} className="section">
      <Container>
        <Reveal stagger className="mx-auto flex max-w-[46rem] flex-col items-center text-center">
          <Label>{whyNow.eyebrow}</Label>
          <p className="mt-7 mb-0 text-[clamp(1.375rem,2.4vw,1.875rem)] leading-[1.3] tracking-[-0.02em] text-balance text-fg">{whyNow.lines[0]}</p>
          <p className="t-lead mt-4 mb-0 text-pretty text-muted">{whyNow.lines[1]}</p>
        </Reveal>
      </Container>
    </section>
  );
}
