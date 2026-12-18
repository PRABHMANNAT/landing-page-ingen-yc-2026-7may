"use client";
import { type ReactNode, useState, useRef, useEffect } from "react";
import {
  ArrowUpRight,
  FileText,
  Folder,
  Map,
  Search,
  ChartNoAxesColumn,
  MessageSquareText,
  PanelsTopLeft,
  type LucideIcon,
} from "lucide-react";
import {
  Brief,
  Matches,
  Report,
  Pack,
  Overview,
  Roadmap,
} from "./ProductWindows";

type Step = [
  string,
  LucideIcon,
  string,
  string,
  string,
  string,
  string,
  ReactNode,
];
const recruiter: Step[] = [
  [
    "Role intake",
    FileText,
    "Aristotle",
    "Define the role together.",
    "Turn a hiring manager’s notes into requirements, then agree on what a candidate should be able to show.",
    "Role brief guide",
    "/resources/aristotle",
    <Brief key="brief" />,
  ],
  [
    "Candidate search",
    Search,
    "Aristotle",
    "See why a candidate fits.",
    "Compare shipped projects, work history and contributions to the same set of requirements. Keep the strongest examples on your shortlist.",
    "Hiring playbook",
    "/resources#hiring-playbook",
    <Matches key="matches" />,
  ],
  [
    "Proof scan",
    ChartNoAxesColumn,
    "Sherlock",
    "Check each claim at its source.",
    "Sherlock links a claim to the work behind it and flags missing context. Your team checks the source and makes the decision.",
    "Proof review guide",
    "/resources/sherlock",
    <Report key="report" />,
  ],
  [
    "Interview command",
    MessageSquareText,
    "Sherlock",
    "Bring the work into the interview.",
    "Start with a specific decision the candidate made. Give each interviewer the relevant source, an open question and a shared scorecard.",
    "Interview guide",
    "/resources/interviews",
    <Pack key="interview" />,
  ],
  [
    "Hiring dashboard",
    PanelsTopLeft,
    "Workspace",
    "Keep the next decision in sight.",
    "Check interviews, team capacity, budget and open decisions across your pipeline before scheduling another call.",
    "Dashboard guide",
    "/resources/dashboard",
    <Overview key="pipeline" />,
  ],
];
const students: Step[] = [
  [
    "Roadmap",
    Map,
    "Aristotle",
    "Make a plan for the role you want.",
    "Give Aristotle a target role, your experience and the hours you have each week. Follow the milestones and track each topic as you go.",
    "Roadmap guide",
    "/resources/roadmap",
    <Roadmap key="roadmap" />,
  ],
  [
    "Job scout",
    Search,
    "Columbus",
    "Find roles that fit your work.",
    "Filter by location, work type and experience. Columbus shows which projects match each role so you can check the original posting.",
    "Job search guide",
    "/resources/jobs",
    <Matches student key="scout" />,
  ],
  [
    "Proof profile",
    ChartNoAxesColumn,
    "Aristotle",
    "Show what you contributed.",
    "Bring projects, repositories, hackathons and certificates into one profile. Explain your part and link the work a recruiter can check.",
    "Profile guide",
    "/resources/profile",
    <Report student key="profile" />,
  ],
  [
    "Interview prep",
    MessageSquareText,
    "Aristotle",
    "Practise with your own projects.",
    "Rehearse the decisions behind a project. Explain your approach, where you got stuck and what you would change next time.",
    "Interview prep guide",
    "/resources/interview-prep",
    <Pack student key="prep" />,
  ],
  [
    "Collections",
    Folder,
    "FORGE",
    "A collection for each application.",
    "Save the role, your roadmap and a tailored profile together. Pick up where you left off before the next interview.",
    "Collections guide",
    "/resources/collections",
    <Overview student key="saved" />,
  ],
];

const examples = {
  recruiter: [
    "For a frontend hire, agree on a task like making search work with a keyboard. That gives everyone a concrete example to look for.",
    "Open a project that looks relevant. Check which part the candidate built before you compare it with another person’s work.",
    "A pull request can show who fixed a bug. If the résumé also says they led the release, ask how they coordinated it.",
    "If a candidate changed the way a page loads, ask what slowed it down and how they knew the change helped.",
    "Before the next team meeting, look for interviews that still need feedback. Decide who will follow up and what the team needs to learn.",
  ],
  student: [
    "If you want a frontend role, try building a search page. Start with the layout, then add filters and test the keyboard controls.",
    "Open the original job listing and compare its requirements with your projects. Choose an example you can explain in detail.",
    "For a group project, describe the feature you owned and credit your teammates. Link to the change so someone can follow your reasoning.",
    "Pick a bug you remember well. Walk through what you noticed, the first thing you tried and how you checked the fix.",
    "A frontend application might lead with your interface work. For a testing role, use the same project to show the cases you covered.",
  ],
};

export default function HowItWorks({ student = false }: { student?: boolean }) {
  const steps = student ? students : recruiter;
  const [active, set] = useState(0);
  const [tabs, enable] = useState(false);
  const scrollArea = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    const mq = matchMedia("(min-width:1024px)");
    const update = () => enable(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!tabs || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const update = () => {
      const area = scrollArea.current;
      if (!area) return;
      const rect = area.getBoundingClientRect();
      const travel = area.offsetHeight - window.innerHeight;
      if (travel <= 0 || rect.top > 100 || rect.bottom < window.innerHeight) return;
      const progress = Math.max(0, Math.min(0.9999, (100 - rect.top) / travel));
      set(Math.floor(progress * steps.length));
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [tabs, steps.length]);
  return (
    <section className="tour" aria-label="How it works">
      <div className="wrap">
        <div className="tour-intro">
          <span>{student ? "FORGE for students" : "iNGEN for recruiters"}</span>
          <h2>
            {student
              ? "From first project to first interview."
              : "From role brief to hiring decision."}
          </h2>
          <p>
            {student
              ? "Start with a job you’d like to do. Aristotle helps you break the skills in the listing into projects you can finish alongside your studies."
              : "Start with the work your new hire needs to do. Aristotle turns that conversation into a brief your team can use to compare applications."}
          </p>
          <p>
            {student
              ? "As you build, save your code, demos and notes in FORGE. Columbus helps you find openings where those projects illustrate a skill the employer needs."
              : "Sherlock connects claims to work samples and highlights what still needs a conversation. Interviewers can look at the same sources before your team decides who to hire."}
          </p>
        </div>
        <div className="tour-scroll" ref={scrollArea}>
        <div className="tour-sticky">
        {tabs && (
          <div className="tour-tabs" role="tablist" aria-label="Feature steps">
            {steps.map(([name, Icon], i) => (
              <button
                key={name}
                ref={(el) => {
                  buttons.current[i] = el;
                }}
                id={"step-" + i}
                role="tab"
                aria-selected={i === active}
                aria-controls={"panel-" + i}
                tabIndex={i === active ? 0 : -1}
                onClick={() => set(i)}
                onKeyDown={(e) => {
                  const next = (
                    {
                      ArrowRight: (i + 1) % steps.length,
                      ArrowLeft: (i + steps.length - 1) % steps.length,
                      Home: 0,
                      End: steps.length - 1,
                    } as Record<string, number>
                  )[e.key];
                  if (next === undefined) return;
                  e.preventDefault();
                  set(next);
                  buttons.current[next]?.focus();
                }}
              >
                <Icon aria-hidden />
                {name}
              </button>
            ))}
          </div>
        )}
        {steps.map(
          ([name, Icon, agent, title, body, link, href, visual], i) => (
            <article
              key={name}
              id={"panel-" + i}
              role={tabs ? "tabpanel" : undefined}
              aria-labelledby={tabs ? "step-" + i : undefined}
              hidden={tabs && active !== i}
            >
              <div className="product-stage">{visual}</div>
              <div className="chapter">
                <div className="chapter-label">
                  <Icon aria-hidden /> {agent} <span>/</span> {name}
                </div>
                <h3>{title}</h3>
                <p>{body}</p>
                <p>{examples[student ? "student" : "recruiter"][i]}</p>
                <div className="guide-actions">
                  <a href={href}>
                    {link}
                    <ArrowUpRight size={16} aria-hidden />
                  </a>
                  <a href={student ? "/demo?view=student" : "/book-demo"}>
                    {student ? "Try the live preview" : "Book a demo"}
                  </a>
                </div>
                <small>Sample workspace · 0{i + 1} / 05</small>
              </div>
            </article>
          ),
        )}
        </div>
        </div>
      </div>
    </section>
  );
}
