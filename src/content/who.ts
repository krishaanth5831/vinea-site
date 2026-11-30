import type { WhoContent } from "./types";

/*
 * Who is building Vinea: a photo, the founder's background, what he has
 * built himself and where Vinea is going. Full-time on Vinea, never "student".
 * Antler is named as an incoming cohort, which is what it is; it is not
 * backing until Antler's investment committee decides. "March 2027" is the
 * one date on the home page, at the founder's request; the copy check allows
 * exactly that phrase. No farm story, at the founder's request.
 */
export const who: WhoContent = {
  id: "who",
  eyebrow: "Who's building it",
  heading: "Krishaanth Ramaraj, full-time on Vinea.",
  photo: {
    src: "/founder/krishaanth.webp",
    alt: "Krishaanth Ramaraj, the founder of Vinea.",
    width: 640,
    height: 800,
  },
  paragraphs: [
    "I have an electrical engineering background, and before Vinea I built drones at Degla AI, a YC-backed startup. I work on Vinea full-time, and I'm an incoming founder in Antler's March 2027 cohort.",
    "So far I've built it myself: the bench arm, the simulation, the ripeness model and the first learned skills. I meet growers in their own greenhouses and build around what they tell me.",
    "Vinea starts with tomatoes in the Netherlands, then peppers and cucumbers on the same pipe rails. The long goal is robots that learn any job under glass from the people who know it.",
  ],
  facts: ["Full-time on Vinea", "Antler, March 2027 cohort", "Before: Degla AI, YC-backed"],
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/krishaanth-ramaraj-230046282" },
    { label: "GitHub", href: "https://github.com/krishaanth5831" },
  ],
};
