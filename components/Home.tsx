import Hero from "./Hero";
import ToolMarquee from "./ToolMarquee";
import HowItWorks from "./sections/HowItWorks";
import GlobeWaitlist from "./GlobeWaitlist";
import WorkSample from "./sections/WorkSample";
import FAQ from "./FAQ";
export default function Home({ student = false }: { student?: boolean }) {
  return (
    <>
      <Hero student={student} />
      <ToolMarquee student={student} />
      <HowItWorks student={student} />
      <WorkSample student={student} />
      <GlobeWaitlist student={student} />
      <FAQ student={student} />
    </>
  );
}
