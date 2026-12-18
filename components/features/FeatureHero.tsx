import { useState } from "react";
import InterviewHero from "./InterviewHero";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Circle,
  ArrowUpRight,
  ClipboardList,
  FileCheck2,
  Route,
} from "lucide-react";

const studentPreview = {
  label: "Roadmap example",
  title: "Frontend portfolio",
  description: "From your first sketch to a shareable project.",
  rows: [
    {
      title: "Pick a project",
      detail: "A searchable product catalogue",
      icon: Route,
      done: true,
    },
    {
      title: "Build and test",
      detail: "Search, filters, and keyboard access",
      icon: Check,
      done: false,
    },
    {
      title: "Publish your proof",
      detail: "Link the demo and explain one tradeoff",
      icon: FileCheck2,
      done: false,
    },
  ],
};

const recruiterPreview = {
  label: "Hiring workflow example",
  title: "Frontend engineer",
  description: "Keep the brief, evidence, and interview together.",
  rows: [
    {
      title: "Agree on the brief",
      detail: "Define what the first hire needs to deliver",
      icon: ClipboardList,
      done: true,
    },
    {
      title: "Review work samples",
      detail: "Check the source and the candidate’s contribution",
      icon: FileCheck2,
      done: false,
    },
    {
      title: "Prepare the interview",
      detail: "Give each reviewer a question and a criterion",
      icon: CalendarDays,
      done: false,
    },
  ],
};

export default function FeatureHero({ isStudent }: { isStudent: boolean }) {
  const preview = isStudent ? studentPreview : recruiterPreview;
  const [done, setDone] = useState(preview.rows.map((row) => row.done));
  const count = done.filter(Boolean).length;
  return (
    <>
      {!isStudent && <InterviewHero />}
      <section
        aria-labelledby={isStudent ? "features-title" : "brief-title"}
        className={isStudent ? "workspace-hero" : "brief-workspace"}
      >
        <div className="product-wrap feature-lead">
          <div>
            <span className="status-pill glass">
              <span />
              {isStudent ? "FORGE for students" : "iNGEN for recruiters"}
            </span>
            {isStudent ? (
              <h1 id="features-title">
                From project
                <br />
                to portfolio.
              </h1>
            ) : (
              <h2 id="brief-title">From brief to interview.</h2>
            )}
            <p>
              {isStudent
                ? "Plan what to learn, document the work you ship and find jobs that fit your projects."
                : "Write the role brief, check the work behind each claim and turn it into interview questions."}
            </p>
            <div className="hero-buttons">
              <Link
                href={isStudent ? "/signup" : "/book-demo"}
                className="btn primary"
              >
                {isStudent ? "Join early access" : "Book a demo"}
                <ArrowUpRight aria-hidden />
              </Link>
              <Link
                href={isStudent ? "/demo?view=student" : "/demo"}
                className="btn glass"
              >
                See the live preview
                <ArrowRight aria-hidden />
              </Link>
            </div>
          </div>
          <figure className="workbench glass">
            <figcaption>
              <span className="lights" aria-hidden>
                <i />
                <i />
                <i />
              </span>
              {preview.label}
            </figcaption>
            <div className="workpad">
              <div className="task-title">
                <div>
                  <h2>{preview.title}</h2>
                  <p>{preview.description}</p>
                </div>
                <div
                  className="task-progress"
                  role="status"
                  aria-label="Steps complete"
                >
                  <svg aria-hidden viewBox="0 0 60 60">
                    <circle cx="30" cy="30" r="26" />
                    <circle
                      cx="30"
                      cy="30"
                      r="26"
                      pathLength="3"
                      strokeDasharray="3"
                      strokeDashoffset={3 - count}
                    />
                  </svg>
                  {count}/{done.length}
                </div>
              </div>
              <ol>
                {preview.rows.map(({ title, detail, icon: Icon }, i) => (
                  <li key={title}>
                    <button
                      type="button"
                      aria-pressed={done[i]}
                      onClick={() =>
                        setDone((old) => old.map((v, n) => (n === i ? !v : v)))
                      }
                    >
                      <Icon aria-hidden size={20} />
                      <span>
                        <strong>{title}</strong>
                        <small>{detail}</small>
                      </span>
                      {done[i] ? (
                        <span className="task-check">
                          <Check size={15} strokeWidth={3} aria-hidden />
                        </span>
                      ) : (
                        <Circle size={21} strokeWidth={1.4} aria-hidden />
                      )}
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </figure>
        </div>
      </section>
    </>
  );
}
