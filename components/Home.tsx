import Hero from "./Hero";
import ToolMarquee from "./ToolMarquee";
import HowItWorks from "./sections/HowItWorks";
import GlobeWaitlist from "./GlobeWaitlist";
import FAQ from "./FAQ";
export default function Home({ student = false }: { student?: boolean }) {
  return (
    <>
      <Hero student={student} />
      <ToolMarquee student={student} />
      <HowItWorks student={student} />
      <GlobeWaitlist />
      <FAQ student={student} />
    </>
  );
}
