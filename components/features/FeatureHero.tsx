import { useState } from "react";
import StudentFilm from "./StudentFilm";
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
} from "lucide-react";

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
  const preview = recruiterPreview;
  const [done, setDone] = useState(preview.rows.map((row) => row.done));
  if (isStudent) return <StudentFilm />;
  const count = done.filter(Boolean).length;
  return (
    <>
      <InterviewHero />
      <section aria-labelledby="brief-title" className="brief-workspace">
        <div className="product-wrap feature-lead">
          <div>
            <span className="status-pill glass">
              <span />
              iNGEN for recruiters
            </span>
            <h2 id="brief-title">From brief to interview.</h2>
            <p>
              Write the role brief, check the work behind each claim and turn it
              into interview questions.
            </p>
            <div className="hero-buttons">
              <Link href="/signup" className="btn primary">
                Book a demo
                <ArrowUpRight aria-hidden />
              </Link>
              <Link href="/demo" className="btn glass">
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
