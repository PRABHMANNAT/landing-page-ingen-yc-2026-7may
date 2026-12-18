import "./chapters.css";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
const features = [
  { title: "Roadmap", guide: "roadmap" },
  { title: "Job search", guide: "jobs" },
  { title: "Proof profile", guide: "profile" },
  { title: "Collections", guide: "collections" },
  { title: "Aristotle chat", guide: "roadmap" },
  { title: "Student workspace", guide: "collections" },
];
const lessons = [
  [
    "roadmap",
    "study",
    "Plan a project you can finish",
    "Choose one skill from a job description and decide what someone should be able to do with your project. For a frontend role, you might build a course finder that works entirely from the keyboard.",
    "Give Aristotle your starting point and weekly study time. Break the project into small milestones. Start with a search field, add a results list and reserve a session for testing with a classmate. Each milestone should leave you with something you can show.",
  ],
  [
    "job-search",
    "job-search",
    "Read past the job title",
    "Look for the tasks you would actually do in the role. An opening called “product intern” might involve writing SQL, talking to users or working on the interface. Each calls for a different example.",
    "Use Columbus to narrow the list by location and type of work. Open the employer’s original listing to check eligibility and deadlines. Save a requirement next to a project that demonstrates it and note where you still need practice.",
  ],
  [
    "proof-profile",
    "development",
    "Show exactly what you contributed",
    "A reviewer opening a team project needs a place to start. Link directly to the relevant change or demo. Write a sentence about the original problem and another describing the part you owned.",
    "For the course finder, show how focus moves from the search field into the results. Include the test that caught a missing keyboard shortcut. If the code is private, recreate the interaction with sample data and share only what you have permission to publish.",
  ],
  [
    "collections",
    "organise",
    "Keep a version for each application",
    "The same project can support different applications. A frontend team may want to see the keyboard controls. A product team may care more about the interviews that changed the design.",
    "Keep the original listing, selected links and a tailored profile together in Collections. Before applying, open the links in a signed-out browser and confirm that the examples match the requirements of this particular job.",
  ],
  [
    "aristotle-chat",
    "coaching",
    "Ask Aristotle a specific question",
    "Start with the decision you are trying to make. For example, “I have two hours before my course finder demo. How can I check the keyboard controls and document the result?”",
    "Use the reply as a starting point for a test you can run. Record what actually happened, fix one issue and add your observations to the project. A reviewer can then follow your reasoning from the initial question to the final change.",
  ],
  [
    "student-workspace",
    "collaboration",
    "Review your work before you apply",
    "Use the workspace to move between a learning plan, your saved roles and the evidence on your profile. Check that the project you have selected is the same version you intend to discuss.",
    "Try a final rehearsal. Open the project, demonstrate one interaction and explain a decision you would reconsider. If you need a long introduction before the example makes sense, add that missing context to the profile.",
  ],
];
export default function StudentChapters({
  preview,
}: {
  preview: (i: number) => ReactNode;
}) {
  const scope = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const sections = Array.from(scope.current!.querySelectorAll("article"));
    let frame = 0;
    function refresh() {
      frame = 0;
      let current = 0;
      sections.forEach((section, i) => {
        if (
          section.getBoundingClientRect().top <=
          Math.max(164, window.innerHeight * 0.34)
        )
          current = i;
      });
      setActive(current);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(refresh);
    }
    refresh();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return (
    <section
      ref={scope}
      className="product-wrap student-chapters"
      aria-label="Student features"
    >
      <nav aria-label="On this page">
        <h2>On this page</h2>
        {features.map(({ title }, i) => (
          <a
            aria-current={active === i ? "location" : undefined}
            key={title}
            href={"#" + lessons[i][0]}
          >
            {title}
          </a>
        ))}
      </nav>
      <div>
        {lessons.map(([slug, cover, title, lead, detail], i) => (
          <article key={slug} id={slug} tabIndex={-1}>
            <header>
              <span>{features[i].title}</span>
              <h2>{title}</h2>
            </header>
            <p>{lead}</p>
            <div className="product-stage">
              <img
                alt=""
                loading="lazy"
                width="900"
                height="580"
                src={"/editorial/" + cover + ".webp"}
              />
              {preview(i)}
            </div>
            <p>{detail}</p>
            <a
              href={"/resources/" + features[i].guide}
              className="product-link"
            >
              {i === 4
                ? "Read the roadmap guide"
                : i === 5
                  ? "Read the collections guide"
                  : "Read the " +
                    features[i].title.toLowerCase() +
                    " guide"}{" "}
              <ArrowUpRight aria-hidden size={16} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
