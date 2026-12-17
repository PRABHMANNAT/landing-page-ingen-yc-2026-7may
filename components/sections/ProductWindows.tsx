import type { ReactNode } from "react";
import {
  Check,
  FileText,
  Search,
  MessageSquareText,
  Bookmark,
  FileCheck2,
  Folder,
  Code2,
  GitPullRequest,
  ClipboardCheck,
  Clock3,
  CalendarDays,
  MapPin,
} from "lucide-react";
import "./tour.css";

export function Window({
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
export function Roadmap() {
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
export function Brief() {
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
export function Matches({ student = false }: { student?: boolean }) {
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
export function Report({ student = false }: { student?: boolean }) {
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
export function Pack({ student = false }: { student?: boolean }) {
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
export function Overview({ student = false }: { student?: boolean }) {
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
