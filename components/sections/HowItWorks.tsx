"use client";
import { type ReactNode, useState, useRef, useEffect } from "react";
import {
  ArrowUpRight,
  Check,
  FileText,
  Map,
  Search,
  ChartNoAxesColumn,
  MessageSquareText,
  PanelsTopLeft,
  Bookmark,
  FileCheck2,
  Folder,
  Code2,
  GitPullRequest,
  ClipboardCheck,
  Clock3,
  CalendarDays,
  MapPin,
  type LucideIcon,
} from "lucide-react";
import "./tour.css";

function Window({
  agent,
  title,
  children,
}: {
  agent: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="product-window">
      <div className="titlebar">
        <span className="lights" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <strong>{agent}</strong>
        <span>{title}</span>
      </div>
      <div className="pane">{children}</div>
    </div>
  );
}
function Tags({ items }: { items: string[] }) {
  return (
    <div className="filters">
      {items.map((x) => (
        <span key={x}>{x}</span>
      ))}
    </div>
  );
}
function Roadmap() {
  return (
    <Window agent="Aristotle" title="Learning roadmap">
      <div className="file-heading">
        <div>
          <small>Target role</small>
          <strong>Frontend Engineer</strong>
        </div>
        <span className="verified">
          <Check /> Generated
        </span>
      </div>
      <div className="duration">
        <CalendarDays />
        12 months <Clock3 />
        420 hours <FileText />
        52 topics
      </div>
      <div className="milestones">
        {[
          ["Internet fundamentals", "Start here"],
          ["CSS Grid & Flexbox", "Layout"],
          ["React & Hooks", "Components"],
          ["APIs", "Data"],
        ].map(([name, part], i) => (
          <div key={name}>
            <span>{i + 1}</span>
            <b>{name}</b>
            <small>{part}</small>
          </div>
        ))}
      </div>
      <div className="note">
        0 of 52 topics complete · Start with the fundamentals.
      </div>
    </Window>
  );
}
function Brief() {
  return (
    <Window agent="Aristotle" title="Role brief">
      <div className="file-heading">
        <div>
          <small>Engineering</small>
          <strong>Founding Full-Stack Engineer</strong>
        </div>
      </div>
      <div className="duration">
        <MapPin /> Sydney / Remote · Seed-stage startup
      </div>
      <div className="criteria">
        {(
          [
            [Code2, "Role requirements", "TypeScript, React and APIs"],
            [
              GitPullRequest,
              "Evidence to look for",
              "Shipped features and tests",
            ],
            [ClipboardCheck, "Search ready", "12 matches · 5 shortlisted"],
          ] as const
        ).map(([Icon, k, v]) => (
          <div key={k}>
            <Icon />
            <div>
              <b>{k}</b>
              <span>{v}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="note">
        Review a shipped feature before the first call.
      </div>
    </Window>
  );
}
function Matches({ student = false }: { student?: boolean }) {
  const rows = student
    ? [
        ["Backend Product Engineer", "Python · SQL · APIs", "96"],
        ["Frontend Engineer", "React · TypeScript", "93"],
        ["Data Analyst", "SQL · Python", "88"],
        ["ML Intern", "Projects · Repositories", "84"],
      ]
    : [
        ["Maya Chen", "Full-stack · Checkout service", "93"],
        ["Alex Rivera", "Backend · Payments API", "92"],
        ["Anika Sharma", "Product · Design systems", "91"],
        ["Owen Brooks", "Data · Reporting", "90"],
      ];
  return (
    <Window
      agent={student ? "Columbus" : "Aristotle"}
      title={student ? "Job scout" : "Candidate search"}
    >
      <div className="file-heading">
        <strong>{student ? "Matching roles" : "Candidate shortlist"}</strong>
        <Search />
      </div>
      <Tags
        items={
          student
            ? ["Remote", "Internship", "Startups", "90%+ match"]
            : ["GitHub", "Work history", "Projects", "Clubs"]
        }
      />
      <div className="matches">
        {rows.map(([name, description, match]) => (
          <div key={name}>
            <span className="profile-icon">
              {student ? (
                <Bookmark />
              ) : (
                name
                  .split(" ")
                  .map((x) => x[0])
                  .join("")
              )}
            </span>
            <div>
              <b>{name}</b>
              <span>{description}</span>
            </div>
            <span className="verified">{match}% fit</span>
          </div>
        ))}
      </div>
    </Window>
  );
}
function Report({ student = false }: { student?: boolean }) {
  const values = student ? [93, 91, 88] : [92, 84, 78];
  return (
    <Window
      agent={student ? "Aristotle" : "Sherlock"}
      title={student ? "Proof profile" : "Proof scan"}
    >
      <div className="summary">
        <svg viewBox="0 0 100 100" aria-hidden>
          <circle cx="50" cy="50" r="42" />
          <circle
            cx="50"
            cy="50"
            r="42"
            pathLength="100"
            strokeDasharray={student ? "82 100" : "92 100"}
          />
          <text x="50" y="57" textAnchor="middle">
            {student ? 82 : 92}%
          </text>
        </svg>
        <div>
          <small>{student ? "Readiness" : "Source coverage"}</small>
          <strong>{student ? "Frontend Engineer" : "Alex Rivera"}</strong>
          <span>
            {student ? "7 projects · 12 repositories" : "5 sources reviewed"}
          </span>
        </div>
      </div>
      <div className="bars">
        {values.map((value, i) => (
          <div key={i}>
            <span>
              {
                (student
                  ? ["React", "TypeScript", "Python"]
                  : ["GitHub activity", "Work history", "Projects"])[i]
              }
            </span>
            <div>
              <i style={{ width: value + "%" }} />
            </div>
            <b>{value}</b>
          </div>
        ))}
      </div>
      <div className="note">
        <FileCheck2 />
        {student
          ? "3 certificates · 4 project samples"
          : "Review the candidate’s role in the API rollout."}
      </div>
    </Window>
  );
}
function Pack({ student = false }: { student?: boolean }) {
  const points = student
    ? ["Project story", "Role fit", "Strengths", "Open questions"]
    : [
        "Why this candidate",
        "Proof summary",
        "Questions to ask",
        "Gaps to discuss",
      ];
  return (
    <Window
      agent={student ? "Aristotle" : "Sherlock"}
      title={student ? "Interview coach" : "Interview pack"}
    >
      <div className="file-heading">
        <div>
          <small>{student ? "Practice session" : "Technical screen"}</small>
          <strong>{student ? "Backend engineering" : "Maya Chen"}</strong>
        </div>
        <MessageSquareText />
      </div>
      <blockquote>
        {student
          ? "How does a request move through the API you built?"
          : "What happens when a payment request times out?"}
      </blockquote>
      <div className="check-grid">
        {points.map((p) => (
          <span key={p}>
            <Check />
            {p}
          </span>
        ))}
      </div>
      <div className="note">
        {student
          ? "Use one real project to explain the trade-off."
          : "Founding full-stack engineer · 6 sources"}
      </div>
    </Window>
  );
}
function Overview({ student = false }: { student?: boolean }) {
  const stats = student
    ? [
        ["4", "Profiles"],
        ["4", "Saved jobs"],
        ["3", "Roadmaps"],
        ["6", "Top matches"],
      ]
    : [
        ["$16.4K", "Budget left"],
        ["5", "Interviews"],
        ["3", "Offer-ready"],
        ["6 wks", "Runway"],
      ];
  const steps = student
    ? ["Saved", "Tailored", "Applied", "Tracked"]
    : ["Shortlist", "Selected", "Interview", "Offer"];
  return (
    <Window
      agent={student ? "FORGE" : "iNGEN"}
      title={student ? "Collections" : "Dashboard"}
    >
      <div className="file-heading">
        <strong>{student ? "My collection" : "Hiring pipeline"}</strong>
        <Folder />
      </div>
      <div className="stat-grid">
        {stats.map(([value, label]) => (
          <div key={label}>
            <strong>{value}</strong>
            <small>{label}</small>
          </div>
        ))}
      </div>
      <div className="pipeline">
        {steps.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
      <div className="note">
        {student
          ? "11 saved items · Frontend application"
          : "Prepare interview packs for this week’s calls."}
      </div>
    </Window>
  );
}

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
export default function HowItWorks({ student = false }: { student?: boolean }) {
  const steps = student ? students : recruiter;
  const [active, set] = useState(0);
  const [tabs, enable] = useState(false);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    const mq = matchMedia("(min-width:1024px)");
    const update = () => enable(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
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
              ? "Plan your learning with Aristotle, find roles with Columbus and keep your best work ready to share."
              : "Aristotle helps you define the role. Sherlock checks the work behind the application. Your team decides who to hire."}
          </p>
        </div>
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
    </section>
  );
}
