import type { TalkContent } from "./types";
import { BOOK_A_CALL, INVESTOR_HELLO, mailto } from "./site";

export const talk: TalkContent = {
  id: "talk",
  eyebrow: "Talk to me",
  heading: ["Grow under glass?", "Let's talk."],
  lead: "I'm looking for growers who will put a robot up against their own crew for a pilot season, for engineers who have kept machines running in a greenhouse every day, and for investors in robotics.",

  ctas: [
    { label: "Book a call", href: BOOK_A_CALL, tone: "primary" },
    { label: "Investor? Say hello", href: INVESTOR_HELLO, tone: "secondary" },
  ],

  partners: {
    text: "Robot lab or research partner? Write to me",
    href: mailto("Vinea — research partner"),
  },
};
