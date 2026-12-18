"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, RotateCcw, Search } from "lucide-react";
import "./sample.css";

function SearchExample() {
  const [fixed, setFixed] = useState(false);
  const [phase, setPhase] = useState<"first" | "second" | "done">("done");
  const timers = useRef<number[]>([]);
  useEffect(
    () => () => timers.current.forEach((id) => window.clearTimeout(id)),
    [],
  );
  function play(next: boolean) {
    timers.current.forEach((id) => window.clearTimeout(id));
    setFixed(next);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      return;
    }
    setPhase("first");
    timers.current = [
      window.setTimeout(() => setPhase("second"), 480),
      window.setTimeout(() => setPhase("done"), 1240),
    ];
  }
  const loading = phase === "first";
  const wrong = phase === "done" && !fixed;
  const outcome = fixed
    ? "The older reply is ignored. Architecture stays on screen."
    : "The older reply replaces Architecture with Art.";
  return (
    <figure
      className="sample-display"
      aria-label="Interactive example of a library search"
    >
      <div className="sample-paper">
        <div
          className="sample-actions"
          role="group"
          aria-label="Search example"
        >
          <button aria-pressed={!fixed} onClick={() => play(false)}>
            Before the fix
          </button>
          <button aria-pressed={fixed} onClick={() => play(true)}>
            After the fix
          </button>
          <button
            aria-label="Replay search"
            title="Replay search"
            onClick={() => play(fixed)}
          >
            <RotateCcw size={17} aria-hidden />
          </button>
        </div>
        <div className="sample-input">
          <Search size={19} aria-hidden />
          Ar<span key={String(loading)}>{loading ? "t" : "chitecture"}</span>
        </div>
        <div className="sample-result">
          {loading ? (
            <div className="sample-loading">Searching the library…</div>
          ) : (
            <div key={wrong ? "art" : "architecture"} className="sample-book">
              <div
                className={wrong ? "cover-print art-print" : "cover-print"}
                aria-hidden
              >
                <span>{wrong ? "Art" : "Arch."}</span>
                <svg viewBox="0 0 120 104" fill="none">
                  {Array.from({ length: 14 }, (_, i) =>
                    wrong ? (
                      <circle
                        key={i}
                        stroke="currentColor"
                        strokeWidth="2"
                        cx="60"
                        cy="56"
                        r={9 + i * 4.3}
                      />
                    ) : (
                      <path
                        key={i}
                        stroke="currentColor"
                        strokeWidth="1.6"
                        d={`M ${i * 7} 106 V ${14 + i * 3} l 40 -21 V 106`}
                      />
                    ),
                  )}
                </svg>
              </div>
              <div>
                <small>Library search result</small>
                <strong>{wrong ? "Art" : "Architecture"}</strong>
                <span>
                  {wrong ? "Painting and sculpture" : "Buildings and cities"}
                </span>
              </div>
            </div>
          )}
        </div>
        <figcaption aria-live="polite" aria-atomic="true">
          {phase === "done"
            ? outcome
            : loading
              ? "The first search is still running."
              : "The second search returns first."}
        </figcaption>
        <noscript>
          <p>
            After the fix, the page ignores older replies and keeps Architecture
            on screen.
          </p>
        </noscript>
      </div>
    </figure>
  );
}

export default function WorkSample({ student }: { student: boolean }) {
  return (
    <div className="case-study">
      {!student && (
        <section aria-labelledby="case-title" className="case-layout wrap">
          <div className="case-copy">
            <h2 id="case-title">Look closer at the work.</h2>
            <p>
              A project is more than a line on a résumé. Looking at a real
              change reveals how someone approaches a problem, makes decisions
              and tests their work.
            </p>
            <p>
              Someone searches for “Art” and quickly changes it to
              “Architecture”. The first search takes longer, so its results
              arrive last and replace the right book.
            </p>
            <p>
              Compare the two versions. The fix keeps the latest result on
              screen. Ask the candidate to walk you through the change and the
              test they wrote.
            </p>
            <a href="/resources/sherlock">
              Read the proof review guide
              <ArrowUpRight size={17} aria-hidden />
            </a>
          </div>
          <SearchExample />
        </section>
      )}
      <section
        aria-labelledby="conversation-title"
        className="conversation wrap"
      >
        <div className="case-copy">
          <span>
            {student ? "Interview practice" : "Interview preparation"}
          </span>
          <h2 id="conversation-title">
            {student ? "Which decision was yours?" : "Ask about the work."}
          </h2>
          <p>
            {student
              ? "Open a project you built with someone else. Pick one change you made and show the original sketch, pull request or test that records it."
              : "A thoughtful interview begins with a real example. Explore the decisions, trade-offs and tests behind the work, and give every candidate room to explain their contribution."}
          </p>
          {student && (
            <p>
              Imagine you redesigned a course planner. What made you replace a
              long list of classes with a weekly view? Explain what a classmate
              struggled with, what you tried and how you checked the new layout.
            </p>
          )}
          <a
            href={
              student ? "/resources/interview-prep" : "/resources/interviews"
            }
          >
            {student ? "Practise for an interview" : "Plan the interview"}
            <ArrowUpRight size={17} aria-hidden />
          </a>
        </div>
        <figure className="conversation-image">
          <img
            src={
              student
                ? "/editorial/coaching.webp"
                : "/editorial/hiring-panel.webp"
            }
            alt={
              student
                ? "Two teammates reviewing a project on a monitor"
                : "Interviewers discussing a project at a table"
            }
            loading="lazy"
          />
        </figure>
      </section>
    </div>
  );
}
