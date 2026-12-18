"use client";

import { useState } from "react";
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
  Pause,
  Play,
  Presentation,
  Code2,
  PanelsTopLeft,
  BookOpen,
  UserRound,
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
    "Hire the right team",
    "With validated assessments and AI interviews, you see what candidates can really do, so you can hire the right people with confidence.",
  ],
  [
    "Build a strong workforce",
    "With personalized, practice-based learning, your people build new skills in the flow of their work, and you can see the growth show up on the job.",
  ],
  [
    "Create an agile organization",
    "With reliable skills data, you can see where you’re strong, spot gaps early, and move people to where the business needs them next.",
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
      {[26, 84, 142, 200, 258, 316, 374].map((y, i) => (
        <path
          key={y}
          d={
            reverse
              ? `M0 200 C40 200 40 ${y} 80 ${y}`
              : `M0 ${y} C40 ${y} 40 200 80 200`
          }
          style={{ animationDelay: -i * 0.27 + "s" }}
        />
      ))}
    </svg>
  );
}
export default function SkillsMap() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="skill-map" aria-labelledby="skill-title">
      <header>
        <h2 id="skill-title">Stop guessing what skills your team has</h2>
        <p>
          Skills are validated from real work and assessments instead of
          surveys, inference, or self-reports. Every employee, role, and people
          decision gets real-world evidence and a clear next step to close
          skills gaps.
        </p>
      </header>
      <div className="skill-graphic" data-paused={paused}>
        <div className="skill-inputs">
          <fieldset>
            <legend>
              <Code2 aria-hidden /> Agentic validation · Sample sources
            </legend>
            <div className="skill-sources">
              {sources.map(([Icon, name], i) => (
                <div key={name} style={{ animationDelay: i * 0.31 + "s" }}>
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
              Assessment evidence
            </strong>
            <p>Work samples and interview notes</p>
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
              Validated skills
            </strong>
            <p>Per person, from real work</p>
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
            <li key={text} style={{ animationDelay: i * 0.68 + "s" }}>
              <Check strokeWidth={3} aria-hidden />
              {text}
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-label={paused ? "Play diagram" : "Pause diagram"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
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
