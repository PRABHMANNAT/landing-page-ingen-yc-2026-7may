import Link from "next/link";
import { platformGuides } from "@/data/platformGuides";
import { studentDocumentation } from "@/data/studentDocumentation";
import WorkflowVisual from "../WorkflowVisual";

const recruiter = [
  ["Start with the role brief", "aristotle"],
  ["Check candidate evidence", "sherlock"],
  ["Prepare a consistent interview", "interviews"],
  ["Track decisions and access", "dashboard"],
];
const student = [
  ["Plan your learning", "roadmap"],
  ["Check the jobs you shortlist", "jobs"],
  ["Document your strongest work", "profile"],
  ["Organise each application", "collections"],
];

export default function FeatureDocumentation({
  isStudent,
}: {
  isStudent: boolean;
}) {
  const chapters = isStudent ? student : recruiter;

  return (
    <section
      aria-labelledby="feature-guide"
      className="product-wrap practice-library"
    >
      <div className="product-heading">
        <span>Field guides</span>
        <h2 id="feature-guide">
          {isStudent
            ? "Using the student workspace."
            : "Using the recruiter workspace."}
        </h2>
        <p>
          {isStudent
            ? "Follow the steps from your first roadmap to a tailored application."
            : "Follow one role from the brief to the interview. Try each checklist at your own pace."}
        </p>
        <Link href="/resources/docs" className="product-link">
          Explore the documentation <span aria-hidden>↗</span>
        </Link>
      </div>
      <div className="chapter-list">
        {chapters.map(([title, slug], i) => {
          const guide = platformGuides[slug],
            documentation = studentDocumentation[slug];
          return (
            <details key={slug} open={i === 0}>
              <summary>
                <span>0{i + 1}</span>
                {title}
                <span aria-hidden>+</span>
              </summary>
              <p>{guide.example}</p>
              <WorkflowVisual
                title="Practice checklist"
                steps={documentation?.labels ?? guide.steps}
                details={documentation?.notes}
              />
              <p>{guide.review}</p>
              <Link
                className="product-link"
                href={"/resources/" + slug}
                aria-label={"Read the guide for " + title}
              >
                Read the guide <span aria-hidden>↗</span>
              </Link>
            </details>
          );
        })}
      </div>
    </section>
  );
}
