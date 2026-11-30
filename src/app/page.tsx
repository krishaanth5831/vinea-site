import { Heard } from "@/components/Heard";
import { Hero } from "@/components/Hero";
import { Jobs } from "@/components/Jobs";
import { Learn } from "@/components/Learn";
import { Roadmap } from "@/components/Roadmap";
import { Status } from "@/components/Status";
import { Talk } from "@/components/Talk";
import { What } from "@/components/What";
import { Who } from "@/components/Who";
import { WhyNow } from "@/components/WhyNow";

/**
 * The home page, written for a grower. It says what Vinea is first, then in
 * two sentences why now, then a picture of it, the jobs it does, how it
 * learns them, who is building it, what it does about the reasons growers haven't bought a robot, where
 * it stands today, what comes next, and the ask.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <WhyNow />
      <What />
      <Jobs />
      <Learn />
      <Who />
      <Heard />
      <Status />
      <Roadmap />
      <Talk />
    </>
  );
}
