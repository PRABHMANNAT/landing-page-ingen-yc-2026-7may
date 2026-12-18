import Hero from "./Hero";
import ToolMarquee from "./ToolMarquee";
import HowItWorks from "./sections/HowItWorks";
import GlobeWaitlist from "./GlobeWaitlist";
import WorkSample from "./sections/WorkSample";
import WorkspaceShowcase from "./sections/WorkspaceShowcase";
import SkillsMap from "./sections/SkillsMap";
import { StudentProof, Practice, RoleGallery } from "./sections/ProofShowcases";
import { Related } from "./Reading";
import FAQ from "./FAQ";
export default function Home({ student = false }: { student?: boolean }) {
  return (
    <>
      <Hero student={student} />
      {student ? <ToolMarquee student /> : <WorkspaceShowcase />}
      {student ? <StudentProof /> : <SkillsMap />}
      <HowItWorks student={student} />
      <WorkSample student={student} />
      {student ? <Practice /> : <RoleGallery />}
      <Related student={student} />
      <GlobeWaitlist student={student} />
      <FAQ student={student} showRelated={false} />
    </>
  );
}
