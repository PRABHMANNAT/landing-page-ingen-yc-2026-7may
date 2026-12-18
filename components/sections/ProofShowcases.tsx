"use client";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  Code2,
  FileText,
  GitBranch,
  MonitorPlay,
  PenLine,
  Video,
  MessageCircle,
  GitPullRequest,
  Eye,
  RotateCcw,
} from "lucide-react";
import "./proof-showcases.css";

const roles = [
  [
    "Founding engineer",
    "Prototype to launch",
    "Shipped a working checkout with a small team.",
    "Release notes",
    "Which part of checkout did you leave out to meet the launch date?",
  ],
  [
    "Backend engineer",
    "Payment retries",
    "Made the payments API safe to retry.",
    "API tests",
    "How did you prevent duplicate charges?",
  ],
  [
    "AI & ML engineer",
    "Search relevance",
    "Compared ranking models on a fixed query set.",
    "Evaluation notebook",
    "Which queries performed worse?",
  ],
  [
    "Account executive",
    "First enterprise sale",
    "Ran discovery and coordinated a pilot.",
    "Redacted deal review",
    "Which objection changed your proposal?",
  ],
  [
    "Product designer",
    "Design systems",
    "Reworked the payment form so customers could finish checkout using only a keyboard.",
    "Interactive prototype",
    "Where did keyboard users get stuck, and how did you test the fix?",
  ],
  [
    "Growth marketer",
    "Activation campaign",
    "Tested two onboarding flows for new users.",
    "Experiment notes",
    "How did you define activation?",
  ],
  [
    "Staff engineer",
    "Service migration",
    "Moved a service across regions in stages.",
    "Architecture notes",
    "How did you plan the rollback?",
  ],
  [
    "GTM engineer",
    "Lead routing",
    "Built a queue for assigning inbound requests.",
    "Workflow demo",
    "How did you handle duplicates?",
  ],
  [
    "Product manager",
    "Product discovery",
    "Narrowed an onboarding redesign to one step.",
    "Decision memo",
    "Which interview changed your roadmap?",
  ],
];
const roleCovers = [
  "build",
  "development",
  "analytics",
  "hiring-panel",
  "review-discussion",
  "planning",
  "coaching",
  "shortlist",
  "fieldwork",
];
export function RoleGallery() {
  const [index, setIndex] = useState(4);
  const [role, skill, summary, source, question] = roles[index];
  return (
    <section
      className="proof-section role-gallery"
      aria-labelledby="roles-title"
    >
      <header>
        <h2 id="roles-title">
          What would you ask{" "}
          {["AI & ML engineer", "Account executive"].includes(role)
            ? "an"
            : "a"}{" "}
          {role === "AI & ML engineer" || role === "GTM engineer"
            ? role
            : role.toLowerCase()}
          ?
        </h2>
        <p>
          Choose a role. See the work sample Sherlock would flag for review and
          the question it raises for your first call.
        </p>
      </header>
      <div className="role-options" role="group" aria-label="Example roles">
        {roles.map(([label], i) => (
          <button
            key={label}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div className="role-fan" key={role}>
          <div className="role-photo">
            <img
              src={"/editorial/" + roleCovers[index] + ".webp"}
              loading="lazy"
              alt=""
              width={660}
              height={470}
            />
            <div>
              <small>Example project</small>
              <strong>{skill}</strong>
            </div>
          </div>
          <div className="role-review">
            <h3>{role}</h3>
            <p>{summary}</p>
            <div>
              <small>
                <FileText size={18} aria-hidden />
                Review
              </small>
              <strong>{source}</strong>
            </div>
            <div>
              <small>
                <MessageCircle size={18} aria-hidden />
                Ask
              </small>
              <strong>{question}</strong>
            </div>
            <a href="/demo">
              Explore the demo <ArrowRight size={17} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const sources = [
  [
    GitBranch,
    "GitHub",
    "Repos, pull requests, reviews",
    "Library search",
    "Fixed stale results by tracking the latest request.",
    "React",
    "Testing",
  ],
  [
    MonitorPlay,
    "Project demo",
    "A feature in action",
    "Accessible checkout",
    "Added keyboard navigation and tested the focus order.",
    "Accessibility",
    "Forms",
  ],
  [
    Code2,
    "Coursework",
    "Labs and capstones",
    "Data explorer",
    "Cleaned a public dataset and documented missing values.",
    "Python",
    "Data analysis",
  ],
  [
    PenLine,
    "Writing",
    "Articles and case studies",
    "Design decisions",
    "Explained the trade-offs behind a simpler signup flow.",
    "Research",
    "UX writing",
  ],
  [
    GitPullRequest,
    "Team projects",
    "Your contribution",
    "Student portal",
    "Built the calendar view and reviewed a teammate’s API change.",
    "TypeScript",
    "Code review",
  ],
] as const;
export function StudentProof() {
  const [index, select] = useState(0);
  const [, name, , title, description, ...skills] = sources[index];
  return (
    <section className="proof-hero">
      <div className="proof-section">
        <header>
          <h2>Your professional identity, built from proof of work.</h2>
          <p>
            Connect your work. Choose a source to see how a project, a decision
            and a skill fit together on your FORGE profile.
          </p>
        </header>
        <div className="source-map">
          <div>
            <h3>Sources</h3>
            <div className="source-picks">
              {sources.map(([Icon, label, detail], i) => (
                <button
                  key={label}
                  aria-pressed={i === index}
                  onClick={() => select(i)}
                >
                  <Icon size={19} />
                  <b>{label}</b>
                  <span>{detail}</span>
                </button>
              ))}
            </div>
          </div>
          <svg
            className="proof-wires"
            viewBox="0 0 120 300"
            preserveAspectRatio="none"
            aria-hidden
          >
            {sources.map(([, label], i) => (
              <path
                key={label}
                data-current={index === i}
                d={`M0 ${30 + i * 60} C65 ${30 + i * 60} 60 150 120 150`}
              />
            ))}
          </svg>
          <div>
            <h3>Profile preview</h3>
            <div className="proof-sheet">
              <div className="proof-name">
                <img src="/editorial/sample-student.webp" width="52" height="52" loading="lazy" alt="" />
                <div>
                  <strong>Lucas M.</strong>
                  <p>Student developer · Sample profile</p>
                </div>
              </div>
              <div key={name} aria-live="polite">
                <small>{name}</small>
                <strong>{title}</strong>
                <p>{description}</p>
                <div>
                  {skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const practice = [
  [
    "AI interviews",
    "Practise one narrow topic at a time.",
    "Use a project you can explain without sharing private files.",
    "How did you find the cause of the slow search?",
    "I timed the requests while typing. Each keystroke sent a new search, so I waited for a pause before sending the next one.",
  ],
  [
    "Human interviews",
    "Ask a classmate or mentor to play the interviewer.",
    "Have them ask about a decision and a test you wrote.",
    "What was your part in the project?",
    "I wrote the search panel. My teammate built the service that returned the results. I tested the panel using only the keyboard.",
  ],
];
export function Practice() {
  const [mode, setMode] = useState(0);
  const [show, setShow] = useState(false);
  const [label, a, b, prompt, answer] = practice[mode];
  return (
    <section className="proof-section interview-practice">
      <div>
        <h2>
          No public work?
          <br />
          No problem.
        </h2>
        <p>
          You can practise with a class assignment, a private internship project
          or a prototype that never shipped.
        </p>
        <p className="rehearse">
          Start with the problem and describe the choice you made. Try answering
          the prompt aloud before opening the example. Leave out client names,
          private data and code you don’t have permission to share.
        </p>
        <div
          className="practice-tabs"
          role="group"
          aria-label="Interview format"
        >
          {practice.map(([name], i) => (
            <button
              key={name}
              aria-pressed={mode === i}
              onClick={() => {
                setMode(i);
                setShow(false);
              }}
            >
              {name}
            </button>
          ))}
        </div>
        {[a, b].map((t) => (
          <p className="practice-point" key={t}>
            <Check size={18} />
            {t}
          </p>
        ))}
        <a href="/resources/interview-prep">
          Practise for an interview <ArrowRight size={18} />
        </a>
      </div>
      <div className="practice-scene">
        <div>
          <Video size={18} /> {label} · Practice
        </div>
        <div className="practice-screen" aria-live="polite" aria-atomic="true">
          <img
            src={
              show
                ? "/editorial/candidate.webp"
                : mode
                  ? "/editorial/recruiter.webp"
                  : "/editorial/development.webp"
            }
            loading="lazy"
            alt=""
            width="600"
            height="380"
          />
          <div key={label + show}>
            <small>{show ? "Sample answer" : "Interviewer"}</small>
            <p>{show ? answer : prompt}</p>
          </div>
        </div>
        <button onClick={() => setShow(!show)}>
          {show ? <RotateCcw /> : <Eye />}
          {show ? "Show question" : "Show sample answer"}
        </button>
      </div>
    </section>
  );
}
