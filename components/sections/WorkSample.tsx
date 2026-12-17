"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  RotateCcw,
  Search,
} from "lucide-react";
import "./sample.css";

const prompts = [
  {
    question: "Which part of the search did you build?",
    listen:
      "Listen for a clear boundary between the team’s work and the candidate’s own change. Ask to see the part they wrote.",
    answer:
      "“A teammate built the search service. I wrote the results panel and fixed how it handled replies that arrived out of order.”",
  },
  {
    question: "How did you make the bug happen again?",
    listen:
      "Ask for a repeatable set of steps. A good explanation connects what the user saw to the order in which the replies arrived.",
    answer:
      "“I delayed the first search, then ran a second one. The right book appeared briefly before the older result replaced it.”",
  },
  {
    question: "How did you know the fix worked?",
    listen:
      "Look for a test that would have failed before the change. What happens if the user clears the search while a request is still running?",
    answer:
      "“I wrote a test that returns the second result first. It checks that the first reply can’t change the title on screen, even if it arrives later.”",
  },
];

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
  const [index, setIndex] = useState(0);
  function advance(delta: number) {
    setIndex((i) => (i + delta + prompts.length) % prompts.length);
  }
  return (
    <div className="case-study">
      <section aria-labelledby="case-title" className="case-layout wrap">
        <div className="case-copy">
          <span>Sample project / Library search</span>
          <h2 id="case-title">
            {student
              ? "Show the bug you fixed."
              : "What does “built search” mean?"}
          </h2>
          <p>
            {student
              ? "“Built a search bar” leaves out the hardest part of the project. Try explaining what went wrong for the person using it."
              : "A résumé says the candidate built a library search. What part did they own? A small bug fix can tell you more than a list of frameworks."}
          </p>
          <p>
            Someone searches for “Art” and quickly changes it to “Architecture”.
            The first search takes longer, so its results arrive last and
            replace the right book.
          </p>
          <p>
            {student
              ? "Show both versions. Then explain how you made the page ignore replies from earlier searches. Include the test that caught the bug."
              : "Compare the two versions. The fix keeps the latest result on screen. Ask the candidate to walk you through the change and the test they wrote."}
          </p>
          <a href={student ? "/resources/profile" : "/resources/sherlock"}>
            {student
              ? "Build your proof profile"
              : "Read the proof review guide"}
            <ArrowUpRight size={17} aria-hidden />
          </a>
        </div>
        <SearchExample />
      </section>
      <section
        aria-labelledby="conversation-title"
        className="conversation wrap"
      >
        <div className="case-copy">
          <span>
            {student ? "Interview practice" : "Interview preparation"}
          </span>
          <h2 id="conversation-title">
            {student ? "Talk through your work." : "Ask about the work."}
          </h2>
          <p>
            {student
              ? "Practise with the search example, then answer each question using a project of your own."
              : "Use the same project to explore ownership, debugging and testing. Give each candidate time to explain their reasoning."}
          </p>
          <a
            href={
              student ? "/resources/interview-prep" : "/resources/interviews"
            }
          >
            {student ? "Practise for an interview" : "Plan the interview"}
            <ArrowUpRight size={17} aria-hidden />
          </a>
        </div>
        <div className="prompt-reader">
          <div className="prompt-nav">
            <span>
              Question {index + 1} of {prompts.length}
            </span>
            <button aria-label="Previous question" onClick={() => advance(-1)}>
              <ArrowLeft size={21} aria-hidden />
            </button>
            <button aria-label="Next question" onClick={() => advance(1)}>
              <ArrowRight size={21} aria-hidden />
            </button>
          </div>
          <div
            aria-live="polite"
            aria-atomic="true"
            className="interview-pages"
          >
            {prompts.map(({ question, answer, listen }, i) => (
              <div key={question} aria-hidden={index !== i}>
                <h3>{question}</h3>
                <h4>{student ? "Example answer" : "What to listen for"}</h4>
                <p>{student ? answer : listen}</p>
              </div>
            ))}
          </div>
          <noscript>
            {prompts.slice(1).map((item) => (
              <div key={item.question}>
                <h3>{item.question}</h3>
                <p>{student ? item.answer : item.listen}</p>
              </div>
            ))}
          </noscript>
        </div>
      </section>
    </div>
  );
}
