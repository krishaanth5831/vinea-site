import type { WhyNowContent } from "./types";

/*
 * Why this can be built now, in two sentences straight after the hero. The
 * home page still says what Vinea is first; this only answers the question a
 * reader has once they know. Taken from /build, without its claim about what
 * nobody else has, which can't be checked.
 */
export const whyNow: WhyNowContent = {
  id: "why-now",
  eyebrow: "Why now",
  lines: [
    "Dutch growers can't find enough skilled people to harvest and deleaf, and the people who know the work best are leaving.",
    "Robot models can now learn a job by watching it done. What they need to learn from is the know-how your crew already has.",
  ],
};
