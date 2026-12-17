"use client";

import { type ReactNode, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Logo from "../Logo";
import { Track } from "../ToolMarquee";
import RotatingEarth from "../ui/RotatingEarth";
import "./signup.css";

const chapters = [
  [
    "Role brief",
    "Turn a hiring manager’s notes into a role your team can agree on.",
  ],
  [
    "Interview pack",
    "Prepare questions about the decisions behind a candidate’s work.",
  ],
  [
    "Learning roadmap",
    "Choose a target role and plan a project around the time you have.",
  ],
  [
    "Proof profile",
    "Show what you contributed with code, demos and project notes.",
  ],
];

function WelcomePanel() {
  // Keep the turn count continuous when stepping from the last preview to the first.
  const [turn, setTurn] = useState(0);
  const index = ((turn % chapters.length) + chapters.length) % chapters.length;
  return (
    <section className="signup-welcome" aria-labelledby="welcome-title">
      <header>
        <h2 id="welcome-title">Welcome to iNGEN</h2>
        <p>For hiring teams and students.</p>
      </header>
      <div className="signup-orbit">
        <RotatingEarth tone="dark" interactive waypoint={turn} />
      </div>
      <div
        className="signup-preview"
        role="group"
        aria-label="Workspace preview"
      >
        <button
          type="button"
          aria-label="Previous feature"
          onClick={() => setTurn((n) => n - 1)}
        >
          <ArrowLeft size={19} aria-hidden />
        </button>
        <div className="signup-captions" aria-live="polite" aria-atomic="true">
          {chapters.map(([title, description], i) => (
            <div
              key={title}
              className="feature-caption"
              aria-hidden={index !== i}
            >
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
        <button
          type="button"
          aria-label="Next feature"
          onClick={() => setTurn((n) => n + 1)}
        >
          <ArrowRight size={19} aria-hidden />
        </button>
        <noscript>
          <p>Interview pack · Learning roadmap · Proof profile</p>
        </noscript>
      </div>
    </section>
  );
}

export default function SignupWelcome({ children }: { children: ReactNode }) {
  return (
    <main className="signup-page">
      <div className="signup-frame">
        <WelcomePanel />
        <div className="signup-side">
          <a className="signup-home" href="/" aria-label="Go back to home">
            <Logo />
          </a>
          <h1>Join early access</h1>
          <p className="signup-intro">
            Join the waitlist and we’ll email you when your workspace is ready.
          </p>
          <div className="signup-controls">{children}</div>
          <noscript>
            <form method="post" action="/api/waitlist">
              <label>
                Email address
                <input
                  name="email"
                  autoComplete="email"
                  type="email"
                  required
                />
              </label>
              <button className="btn primary" type="submit">
                Join early access
              </button>
              <p>
                By proceeding, you agree to our{" "}
                <a href="/terms">Terms of Service</a>.
              </p>
            </form>
          </noscript>
        </div>
      </div>
      <section className="signup-partners" aria-label="Upcoming integrations">
        <p>Integrations coming soon</p>
        <Track />
      </section>
    </main>
  );
}
