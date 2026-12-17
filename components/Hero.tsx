"use client";
import { preload } from "react-dom";
import { useState } from "react";
import { ArrowUpRight, ArrowRight, Search, Layers3 } from "lucide-react";
export default function Hero({ student }: { student: boolean }) {
  preload("/glass.webp", { as: "image", fetchPriority: "high" });
  const [query, set] = useState("");
  return (
    <section className="landing" data-enter>
      <div className="hero-content">
        <div className="status-pill glass">
          <span />
          Early access <i /> Aristotle + {student ? "Columbus" : "Sherlock"}
        </div>
        <h1>
          {(student ? "Get placed faster, with proof." : "Proof-first hiring.")
            .split(" ")
            .map((word, i) => (
              <span className="word" key={word}>
                <span style={{ animationDelay: i * 70 + "ms" }}>
                  {word}
                </span>{" "}
              </span>
            ))}
        </h1>
        <p>
          {student
            ? "Aristotle maps your path, Columbus scouts matching jobs, and FORGE helps you show what you built."
            : "iNGEN checks the work behind each resume, builds your shortlist and prepares interview questions tied to real projects."}
        </p>
        <div className="hero-buttons">
          <a
            className="btn primary"
            href={student ? "/resources/roadmap" : "/signup"}
          >
            {student ? "Build my roadmap" : "Join early access"}
            <ArrowUpRight aria-hidden />
          </a>
          <a
            className="btn glass"
            href={student ? "/resources/jobs" : "/book-demo"}
          >
            {student ? "Scout matching jobs" : "Book a demo"}
          </a>
        </div>
        {student && (
          <p className="supporting">
            Roadmap · Jobs · Proof Profile · Collections
          </p>
        )}
        <div className="prompt">
          <label htmlFor="prompt">
            {student
              ? "Tell Aristotle the role you’re training for"
              : "Tell iNGEN who you need to hire"}
          </label>
          <form
            className="glass"
            action={student ? "/resources/roadmap" : "/demo"}
            onSubmit={(event) => {
              event.preventDefault();
              if (!student)
                try {
                  sessionStorage.setItem("ingen.preview", query);
                } catch {}
              location.assign(student ? "/resources/roadmap" : "/demo#sample");
            }}
          >
            <div className="agent">
              <Layers3 size={16} aria-hidden /> Aristotle <i />
              {student ? "Roadmap generator" : "Hiring agent"}
            </div>
            <div className="search-line">
              <Search size={20} aria-hidden />
              <input
                autoComplete="off"
                id="prompt"
                value={query}
                onChange={(event) => set(event.target.value)}
                placeholder={
                  student
                    ? "Frontend engineer in 12 months"
                    : "Find a full-stack engineer in Sydney"
                }
                maxLength={95}
              />
              <button aria-label={student ? "Open roadmap guide" : "Search"}>
                <ArrowRight size={22} />
              </button>
            </div>
          </form>
        </div>
        {student && (
          <p className="supporting">
            Aristotle plans the path. Columbus scouts the roles. You ship the
            proof.
          </p>
        )}
      </div>
    </section>
  );
}
