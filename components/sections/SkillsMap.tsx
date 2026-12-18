"use client";

import { useRef, useEffect, useState, useId } from "react";
import {
  BookMarked,
  FlaskConical,
  PenTool,
  NotebookText,
  PanelsLeftBottom,
  BriefcaseBusiness,
  Check,
  ChartNoAxesColumn,
  FileCheck2,
  FileText,
  GitPullRequest,
  Globe,
  Presentation,
  Code2,
  PanelsTopLeft,
  BookOpen,
  UserRound,
  Maximize2,
  Minimize2,
} from "lucide-react";
import "./skills-map.css";

const sources = [
  [GitPullRequest, "Pull requests"],
  ["/brands/github.svg", "GitHub"],
  ["/brands/notion.svg", "Notion"],
  [PanelsTopLeft, "Portfolio"],
  [FileText, "Résumé"],
  [Globe, "Live projects"],
  ["/brands/coursera.png", "Coursera"],
  [BookMarked, "Coursework"],
  [NotebookText, "Writing"],
  [PanelsLeftBottom, "Prototypes"],
  [Presentation, "Demos"],
  [BookOpen, "Case studies"],
  [Code2, "Code samples"],
  ["/brands/linkedin.svg", "LinkedIn"],
  [FileCheck2, "Test results"],
  [BriefcaseBusiness, "Work history"],
  [FlaskConical, "Lab notes"],
  [PenTool, "Designs"],
] as const;
const decisions = [
  "Role planning",
  "Candidate search",
  "Gap analysis",
  "Shortlists",
  "Interview prep",
  "Team review",
  "Hiring",
];
const benefits = [
  [
    "Read the original change",
    "A project link shows the finished checkout. The pull request shows which part the candidate wrote.",
  ],
  [
    "Check the edge cases",
    "Look at the tests. For a payments role, a test that catches a duplicate charge tells you how the candidate handles a failed request.",
  ],
  [
    "Ask about the decision",
    "If the source leaves a gap, ask the candidate to explain it. For example, why did they choose to retry a payment at all?",
  ],
];

function Paths({ reverse = false }) {
  return (
    <svg
      aria-hidden
      className="skill-paths"
      viewBox="0 0 80 400"
      preserveAspectRatio="none"
    >
      {Array.from({ length: reverse ? 7 : 6 }, (_, i) => {
        const y = reverse ? ((i + 0.5) * 400) / 7 : ((i + 0.5) * 400) / 6;
        const d = reverse
          ? `M0 200 C40 200 40 ${y} 80 ${y}`
          : `M0 ${y} C40 ${y} 40 200 80 200`;
        return (
          <g key={i}>
            <path d={d} />
            <path
              className="signal-trace"
              pathLength={1}
              d={d}
              style={{
                animationDelay: (reverse ? 1.6 : 0.48) + i * 0.08 + "s",
              }}
            />
          </g>
        );
      })}
    </svg>
  );
}
export default function SkillsMap() {
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  const diagram = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = diagram.current!;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("flowing");
          observer.disconnect();
        }
      },
      { threshold: 0.18 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <section className="skill-map" aria-labelledby="skill-title">
      <header>
        <h2 id="skill-title">What counts as evidence for a role?</h2>
        <p>
          Follow a project from the original work sample to a question your
          hiring team can ask. These are examples of evidence a candidate might
          share.
        </p>
      </header>
      <button
        type="button"
        className="skill-diagram-toggle"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => {
          if (expanded) document.getElementById(id)?.scrollTo({ left: 0 });
          setExpanded(!expanded);
        }}
      >
        {expanded ? (
          <Minimize2 size={16} aria-hidden />
        ) : (
          <Maximize2 size={16} aria-hidden />
        )}
        {expanded ? "Fit diagram to screen" : "View larger diagram"}
      </button>
      <div
        id={id}
        className="skill-viewport"
        data-expanded={expanded}
        tabIndex={expanded ? 0 : undefined}
        role={expanded ? "region" : undefined}
        aria-label={
          expanded ? "Work samples diagram, scroll horizontally" : undefined
        }
      >
        <div className="skill-scale">
          <div className="skill-graphic" ref={diagram}>
            <div className="skill-inputs">
              <fieldset>
                <legend>
                  <Code2 aria-hidden /> Work samples
                </legend>
                <div className="skill-sources">
                  {sources.map(([Icon, name], i) => (
                    <div key={name} style={{ animationDelay: i * 0.045 + "s" }}>
                      {typeof Icon === "string" ? (
                        <img src={Icon} width="20" height="20" alt="" />
                      ) : (
                        <Icon aria-hidden />
                      )}
                      {name}
                    </div>
                  ))}
                </div>
              </fieldset>
              <div className="skill-panel">
                <strong>
                  <FileCheck2 aria-hidden />
                  Interview notes
                </strong>
                <p>What the candidate explained</p>
                <div className="skill-types">
                  {[
                    "Technical",
                    "Behavioral",
                    "Problem solving",
                    "Communication",
                  ].map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
            <Paths />
            <div className="skill-stack">
              <div className="skill-panel">
                <strong>
                  <BriefcaseBusiness aria-hidden />
                  Job profiles
                </strong>
                <p>The skills each role uses</p>
                <div className="skill-lines" aria-hidden>
                  <i />
                  <i />
                  <i />
                </div>
              </div>
              <div className="skill-panel">
                <strong>
                  <ChartNoAxesColumn aria-hidden />
                  Skills review
                </strong>
                <p>Linked to the source</p>
                <div className="skill-profile">
                  <UserRound aria-hidden />
                  <span>Project evidence</span>
                </div>
              </div>
              <div className="skill-panel">
                <strong>
                  <FileText aria-hidden />
                  Role criteria
                </strong>
                <p>What needs a follow-up?</p>
                <svg viewBox="0 0 180 38" aria-hidden>
                  <path
                    d="M0 37 Q27 36 55 17 T119 16 T180 37"
                    fill="#e7efff"
                    stroke="#829fe1"
                  />
                  <circle cx="119" cy="16" r="4" fill="#3f74ea" />
                </svg>
              </div>
            </div>
            <Paths reverse />
            <ul className="skill-decisions">
              {decisions.map((text, i) => (
                <li
                  key={text}
                  style={{ animationDelay: 2.15 + i * 0.09 + "s" }}
                >
                  <Check strokeWidth={3} aria-hidden />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="skill-benefits">
        {benefits.map(([title, body]) => (
          <div key={title}>
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
