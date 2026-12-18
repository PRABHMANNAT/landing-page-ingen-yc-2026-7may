"use client";
import { useState, useRef, useEffect } from "react";
import {
  ArrowUpRight,
  Mail,
  Video,
  Phone,
  MessageCircle,
  Send,
  GitPullRequest,
  FileCheck2,
  Search,
  FolderOpen,
  ClipboardCheck,
  CalendarDays,
  Users,
} from "lucide-react";
import "./hiring-showcase.css";

const channels = [
  [Mail, "Email"],
  [MessageCircle, "Message"],
  [Video, "Video"],
  [Phone, "Phone"],
  [Send, "Follow-up"],
] as const;
const stages = ["Applied", "Screened", "Booked", "Interview"];
const prompts = [
  "Which part did you own?",
  "How did you reproduce the error?",
  "Which test covers the fix?",
  "What would you do differently?",
  "Who reviewed the change?",
];
export function Accelerate() {
  const [index, set] = useState(0);
  const [stage, choose] = useState(2);
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          entry.target.classList.toggle("in-view", entry.isIntersecting);
      },
      { threshold: 0.15 },
    );
    grid.current
      ?.querySelectorAll(".accel-panel")
      .forEach((panel) => observer.observe(panel));
    return () => observer.disconnect();
  }, []);
  return (
    <section className="hire-section">
      <h2>Accelerate Hiring</h2>
      <p>Outreach, engagement, screening, scoring, interviews, and follow-up</p>
      <div className="accel-grid" ref={grid}>
        <div>
          <div className="accel-panel">
            <small>
              Outreach map <span>Example</span>
            </small>
            <div className="channels">
              <strong>iNGEN</strong>
              {channels.map(([Icon, name], i) => (
                <span
                  style={{
                    left: 50 + 44 * Math.sin((i * 2 * Math.PI) / 5) + "%",
                    top: 50 - 44 * Math.cos((i * 2 * Math.PI) / 5) + "%",
                  }}
                  key={name}
                >
                  <Icon style={{ animationDelay: i * 0.75 + "s" }} />
                  {name}
                </span>
              ))}
            </div>
            <p>Personalise the first message with a specific piece of work.</p>
          </div>
          <h3>Engage Instantly</h3>
        </div>
        <div>
          <div className="accel-panel">
            <small>
              Scoring · Sample rubric <span>{index + 1} / 5</span>
            </small>
            <div className="rubric-question" aria-live="polite">
              {prompts[index]}
            </div>
            <div className="rubric" key={index} aria-hidden>
              {Array.from({ length: 8 }, (_, i) => (
                <svg key={i} viewBox="0 0 60 60">
                  <polygon
                    points="30,2 58,23 47,56 13,56 2,23"
                    fill="none"
                    stroke="#426754"
                  />
                  <polygon
                    points={`30,${8 + (i + index) * 1.6} 50,24 ${45 - index * 3},50 15,${48 - i * 2} ${10 + i * 1.4},24`}
                    fill="#8ab399"
                  />
                </svg>
              ))}
            </div>
            <button onClick={() => set((index + 1) % prompts.length)}>
              Next question <ArrowUpRight size={16} />
            </button>
          </div>
          <h3>Evaluate Fairly</h3>
        </div>
        <div>
          <div className="accel-panel">
            <small>
              Time to interview <span>Example</span>
            </small>
            <strong className="stage-time">
              {["0h", "2h", "6h", "24h"][stage]}
            </strong>
            <svg
              key={stage}
              viewBox="0 0 300 110"
              className="curve"
              aria-hidden
            >
              <path d="M0 5 C160 5 125 105 300 105 V110 H0" fill="white" />
              <path
                d="M0 5 C160 5 125 105 300 105"
                stroke="#23452f"
                fill="none"
                strokeWidth="2"
                pathLength="1"
              />
              <circle
                cx={[4, 91, 194, 296][stage]}
                cy={[5, 20, 83, 105][stage]}
                r="4"
                fill="#214427"
              />
            </svg>
            <div className="stage-list">
              {stages.map((label, i) => (
                <button
                  key={label}
                  aria-pressed={stage === i}
                  onClick={() => choose(i)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <h3>Hire Faster</h3>
        </div>
      </div>
    </section>
  );
}

const samples = [
  [
    "M. Chen",
    "Frontend",
    "Search fix",
    "Merged a change that keeps older search results from replacing the latest result.",
    "Which failure did the test reproduce?",
  ],
  [
    "S. Patel",
    "Backend",
    "Retry handling",
    "Added an idempotency key so a retry can reuse a payment request.",
    "What if both requests arrive together?",
  ],
  [
    "J. Lee",
    "Design",
    "Checkout flow",
    "Documented keyboard navigation and tested focus order in a prototype.",
    "How did testing change the design?",
  ],
];
export function SherlockShowcase({ guide = false }: { guide?: boolean }) {
  const [index, set] = useState(0);
  const [name, , project, proof, followup] = samples[index];
  return (
    <section className="hire-section sherlock-show" id="sherlock-review">
      <h2>
        {guide
          ? "A search you can pick up again"
          : "Unlimited sourcing and outreach"}
      </h2>
      <p>
        {guide
          ? "Keep a role brief, its shortlist and your review notes together. Return to the same criteria when another application arrives."
          : "Growth includes unlimited Aristotle searches and email sequencing. Sherlock checks the work behind a match so your team can write a relevant introduction."}
      </p>
      <div className="sherlock-panels">
        <div>
          <h3>{guide ? "Standing searches" : "Collaborative by design"}</h3>
          <p>
            Select a sample candidate to open Sherlock’s review. Compare their
            work against the same brief before outreach.
          </p>
          <div className="sample-wash">
            <div className="review-window">
              <strong>
                <FolderOpen /> Engineering shortlist
              </strong>
              {samples.map(([person, role, work], i) => (
                <button
                  key={person}
                  aria-pressed={index === i}
                  onClick={() => set(i)}
                >
                  <span>{person}</span>
                  <span>{role}</span>
                  <span>{work}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div>
          <h3>Sherlock, your proof agent</h3>
          <p>
            Check a specific claim, see what supports it and prepare a
            follow-up. Your team decides whom to contact.
          </p>
          <div className="sample-wash">
            <div className="review-window" aria-live="polite">
              <strong>
                <FileCheck2 /> {name} · {project}
              </strong>
              <p>
                <GitPullRequest />
                {proof}
              </p>
              <p>
                <MessageCircle />
                {followup}
              </p>
            </div>
          </div>
        </div>
      </div>
      {guide ? (
        <>
          <h2>Sherlock works inside your hiring workspace</h2>
          <p>
            Follow one candidate from the role brief to the interview. Open the
            original source before you use a finding in a hiring decision.
          </p>
          <div className="agent-steps">
            {(
              [
                [
                  Search,
                  "Search",
                  "Use the role criteria agreed with the hiring manager.",
                ],
                [
                  Users,
                  "Collections",
                  "Save candidates with the work you want to discuss.",
                ],
                [
                  ClipboardCheck,
                  "Proof review",
                  "Trace a specific claim to a project or work sample.",
                ],
                [
                  CalendarDays,
                  "Interviews",
                  "Give the interviewer a question to resolve an open point.",
                ],
              ] as const
            ).map(([Icon, title, body]) => (
              <div key={title}>
                <Icon />
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </>
      ) : (
        <a className="product-link" href="/resources/sherlock">
          Explore Sherlock <ArrowUpRight size={16} />
        </a>
      )}
    </section>
  );
}
