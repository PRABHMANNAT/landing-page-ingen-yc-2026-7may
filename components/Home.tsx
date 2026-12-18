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

      <section className="wrap home-story">
        <h2>
          {student
            ? "What did you change after the first demo?"
            : "What would you ask in the first interview?"}
        </h2>
        {student ? (
          <div>
            <p>
              Your team built a timetable app. During the demo, a classmate
              picked two tutorials that started at the same time. That moment
              gives you a starting point for your portfolio.
            </p>
            <p>
              Show the original screen alongside your revision. Explain why you
              chose to warn students about the clash while they were choosing
              classes. Include the test you ran with a classmate and what you’d
              still like to improve.
            </p>
            <p>
              On your FORGE profile, give your teammates credit for the parts
              they built. Link directly to your design or code so an interviewer
              can see which decisions were yours.
            </p>
          </div>
        ) : (
          <div>
            <p>
              A candidate says they cut checkout time in half. Before the call,
              your team wants to know where shoppers were getting stuck and
              which change made the difference.
            </p>
            <p>
              Start with the role brief in Aristotle. If the job involves
              improving a customer journey, ask Sherlock to find the parts of
              the candidate’s work that show how they measured the problem. A
              before-and-after chart might show a shorter checkout while leaving
              out shoppers who abandoned their baskets.
            </p>
            <p>
              That gap gives the interviewer a specific question to ask. “How
              did you account for customers who never finished checking out?”
              Record the answer next to the chart so the rest of the panel can
              follow the candidate’s reasoning.
            </p>
          </div>
        )}
      </section>
      <Related student={student} />
      <GlobeWaitlist student={student} />
      <FAQ student={student} showRelated={false} />
    </>
  );
}
