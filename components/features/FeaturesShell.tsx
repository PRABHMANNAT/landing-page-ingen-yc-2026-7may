"use client";

import { useState } from "react";
import {
  Brief,
  Matches,
  Report,
  Pack,
  Overview,
  Roadmap,
  Window,
} from "../sections/ProductWindows";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarCheck2,
  ChevronDown,
  Check,
  ChevronRight,
  ClipboardList,
  FileCheck2,
  FolderKanban,
  LayoutDashboard,
  ListFilter,
  MessagesSquare,
  NotebookPen,
  Route,
  ScanSearch,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";
import { useAudience } from "@/components/AudienceContext";
import { platformGuides } from "@/data/platformGuides";
import { studentDocumentation } from "@/data/studentDocumentation";
import FAQ from "../FAQ";
import { Accelerate, SherlockShowcase } from "./HiringShowcase";
import StudentChapters from "./StudentChapters";
import FeatureHero from "./FeatureHero";
import FeatureDocumentation from "./FeatureDocumentation";
import WorkflowVisual from "../WorkflowVisual";

type Feature = {
  icon: LucideIcon;
  label: string;
  title: string;
  description: string;
  details: [string, string];
  guide: string;
};

const recruiterFeatures: Feature[] = [
  {
    icon: LayoutDashboard,
    label: "Hiring overview",
    title: "Hiring dashboard",
    description:
      "See what’s coming up and who needs to act across your open roles.",
    details: [
      "Track interviews and candidate stages",
      "Review budget, capacity, and next actions",
    ],
    guide: "dashboard",
  },
  {
    icon: ClipboardList,
    label: "Role planning",
    title: "Job brief builder",
    description:
      "Turn a conversation with Aristotle into a brief the hiring team can review.",
    details: [
      "Define responsibilities and role requirements",
      "Draft a job post and search query from the brief",
    ],
    guide: "aristotle",
  },
  {
    icon: ListFilter,
    label: "Candidate sourcing",
    title: "Candidate search",
    description:
      "Start with a draft job description, then refine the search around the requirements the team agrees on.",
    details: [
      "Use a sample role or paste your own brief",
      "Review a ranked shortlist against your criteria",
    ],
    guide: "aristotle",
  },
  {
    icon: ScanSearch,
    label: "Evidence review",
    title: "Profile analysis",
    description:
      "Use Sherlock to check the source and context behind a candidate’s claims.",
    details: [
      "Review work samples and their sources",
      "Record unanswered questions for follow-up",
    ],
    guide: "sherlock",
  },
  {
    icon: CalendarCheck2,
    label: "Interview preparation",
    title: "Interview workspace",
    description:
      "Bring the relevant candidate evidence into the interview so the team can ask better questions.",
    details: [
      "Review candidate status and source material",
      "Prepare role-specific interview questions",
    ],
    guide: "interviews",
  },
  {
    icon: SlidersHorizontal,
    label: "Team administration",
    title: "Workspace settings",
    description:
      "Set up your workspace around how your team hires and reviews candidates.",
    details: [
      "Review agent and sourcing preferences",
      "Configure supported integrations",
    ],
    guide: "settings",
  },
];

const studentFeatures: Feature[] = [
  {
    icon: Route,
    label: "Learning plan",
    title: "Roadmap",
    description:
      "Tell Aristotle your target role and weekly study time. Turn the plan into milestones you can adjust as you go.",
    details: [
      "Plan around your experience and weekly hours",
      "Track completed topics and project milestones",
    ],
    guide: "roadmap",
  },
  {
    icon: ListFilter,
    label: "Job discovery",
    title: "Job search",
    description:
      "Use Columbus to find roles worth reading and see how they relate to your experience.",
    details: [
      "Filter by work type and location",
      "Review why a role matches and check the source listing",
    ],
    guide: "jobs",
  },
  {
    icon: FileCheck2,
    label: "Work samples",
    title: "Proof profile",
    description:
      "Bring projects, repositories, and certifications together so a reviewer can see what you contributed.",
    details: [
      "Add evidence and context to each project",
      "Use work samples to prepare interview talking points",
    ],
    guide: "profile",
  },
  {
    icon: FolderKanban,
    label: "Application organisation",
    title: "Collections",
    description:
      "Keep the jobs, roadmaps, and profile versions you need for each application in one place.",
    details: [
      "Group saved jobs and work samples by role",
      "Keep tailored profiles alongside your shortlist",
    ],
    guide: "collections",
  },
  {
    icon: MessagesSquare,
    label: "Planning assistant",
    title: "Aristotle chat",
    description:
      "Ask for help with the roadmap or profile you’re working on without leaving the workspace.",
    details: [
      "Start with a suggested prompt or your own question",
      "Collapse the chat when you need more room",
    ],
    guide: "roadmap",
  },
  {
    icon: NotebookPen,
    label: "Workspace layout",
    title: "Student workspace",
    description:
      "Move between your roadmap, profile, and applications from a single workspace.",
    details: [
      "Choose light or dark mode",
      "Find project evidence and saved materials from the workspace",
    ],
    guide: "collections",
  },
];

function Preview({ student, index }: { student: boolean; index: number }) {
  if (student) {
    switch (index) {
      case 0:
        return <Roadmap />;
      case 1:
        return <Matches student />;
      case 2:
        return <Report student />;
      case 3:
        return <Overview student />;
      case 4:
        return (
          <Window agent="Aristotle" title="Project chat">
            <div className="sample-chat">
              <p>How can I show my work on the search page?</p>
              <b>Aristotle</b>
              <p>
                Link the change you made. Explain how you tested keyboard
                navigation and what you learned from the results.
              </p>
              <p>Can I add a short demo?</p>
              <b>Aristotle</b>
              <p>Yes. Show the search, the filters and the empty state.</p>
            </div>
          </Window>
        );
    }
  } else {
    switch (index) {
      case 0:
        return <Overview />;
      case 1:
        return <Brief />;
      case 2:
        return <Matches />;
      case 3:
        return <Report />;
      case 4:
        return <Pack />;
    }
  }
  const rows = student
    ? [
        ["Appearance", "Light"],
        ["Learning plan", "Frontend Engineer"],
        ["Current collection", "Frontend roles"],
      ]
    : [
        ["Role planning", "Aristotle"],
        ["Evidence review", "Sherlock"],
        ["Search location", "Sydney, remote"],
      ];
  return (
    <Window agent={student ? "FORGE" : "iNGEN"} title="Workspace">
      <div className="file-heading">
        <strong>Preferences</strong>
        <SlidersHorizontal />
      </div>
      <dl className="sample-settings">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="note">
        {student ? "My workspace" : "Hiring team"} · Settings saved
      </div>
    </Window>
  );
}
function Explorer({ student }: { student: boolean }) {
  const features = student ? studentFeatures : recruiterFeatures;
  const [active, setActive] = useState(0);
  return (
    <section
      className="product-wrap feature-browser"
      aria-labelledby="feature-overview"
    >
      <div className="product-heading">
        <span>Explore the workspace</span>
        <h2 id="feature-overview">
          {student
            ? "Tools for planning and applying."
            : "Tools for each stage of hiring."}
        </h2>
      </div>
      <div className="explore-grid">
        <div
          className="feature-picker"
          role="group"
          aria-label="Explore features"
        >
          {features.map(({ icon: Icon, title }, i) => (
            <button
              key={title}
              type="button"
              aria-pressed={i === active}
              aria-controls={"feature-" + i}
              onClick={() => setActive(i)}
            >
              <Icon size={20} aria-hidden />
              {title}
              <ChevronRight size={17} aria-hidden />
            </button>
          ))}
        </div>
        {features.map((feature, i) => {
          const documentation = studentDocumentation[feature.guide];
          return (
            <article
              key={feature.title}
              id={"feature-" + i}
              hidden={active !== i}
              className="feature-view"
            >
              <div className="product-stage">
                <Preview student={student} index={i} />
                <span>Sample workspace</span>
              </div>
              <div className="feature-description">
                <span>{feature.label}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <ul>
                  {feature.details.map((detail) => (
                    <li key={detail}>
                      <Check size={16} aria-hidden />
                      {detail}
                    </li>
                  ))}
                </ul>
                <a
                  href={"/resources/" + feature.guide}
                  className="product-link"
                >
                  Read the guide <ArrowUpRight size={16} aria-hidden />
                </a>
              </div>
              <details className="try-workflow">
                <summary>
                  Try the workflow <ChevronDown size={19} aria-hidden />
                </summary>
                <WorkflowVisual
                  title={feature.title}
                  steps={
                    documentation?.labels ?? platformGuides[feature.guide].steps
                  }
                  details={documentation?.notes}
                />
              </details>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default function FeaturesShell() {
  const { audience, setAudience } = useAudience();
  const isStudent = audience === "student";
  return (
    <>
      <FeatureHero key={audience} isStudent={isStudent} />
      {!isStudent && <Accelerate />}
      {isStudent ? (
        <StudentChapters
          features={studentFeatures}
          preview={(i) => <Preview student index={i} />}
        />
      ) : (
        <Explorer student={false} />
      )}
      {!isStudent && <SherlockShowcase />}
      <section className="product-wrap proof-link">
        <div className="product-heading">
          <span>The proof profile</span>
          <h2>
            {isStudent
              ? "Show the work behind your profile."
              : "See what a candidate built."}
          </h2>
          <p>
            {isStudent
              ? "Use your FORGE profile to share a project, explain your contribution and prepare for the interview."
              : "Open a student’s FORGE profile to review their projects, check sources with Sherlock and prepare a follow-up question."}
          </p>
          <div className="ctas">
            <button
              type="button"
              className="btn primary"
              onClick={() => {
                setAudience(isStudent ? "recruiter" : "student");
                window.scrollTo(0, 0);
              }}
            >
              {isStudent ? "See the recruiter view" : "See the student view"}
            </button>
            <Link className="btn glass" href="/pricing">
              See pricing
            </Link>
          </div>
        </div>
        <WorkflowVisual
          key={audience}
          title="From project to interview"
          steps={[
            "Share a work sample",
            "Review the source and contribution",
            "Discuss the work in an interview",
          ]}
          details={[
            "Include a permitted link, your contribution and one outcome the reviewer can check.",
            "Open the source and separate what it demonstrates from what still needs a follow-up.",
            "Ask about one decision, alternative or test result using the same role criteria for each candidate.",
          ]}
        />
      </section>
      {!isStudent && <FeatureDocumentation isStudent={false} />}
      <FAQ
        key={audience + "-faq"}
        student={isStudent}
        view={isStudent ? "student" : "features"}
      />
    </>
  );
}
