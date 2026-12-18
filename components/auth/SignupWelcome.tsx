"use client";

import { type ReactNode } from "react";

import { Track } from "../ToolMarquee";
import RotatingEarth from "../ui/RotatingEarth";
import "./signup.css";

function WelcomePanel() {
  return (
    <section className="signup-welcome" aria-labelledby="welcome-title">
      <header>
        <h2 id="welcome-title">Welcome to iNGEN</h2>
        <p>For hiring teams and students.</p>
      </header>
      <div className="signup-orbit">
        <RotatingEarth tone="dark" interactive autoRotate />
      </div>
      <section className="signup-partners" aria-label="Upcoming integrations">
        <p>Integrations coming soon</p>
        <Track />
      </section>
    </section>
  );
}

export default function SignupWelcome({ children }: { children: ReactNode }) {
  return (
    <main className="signup-page">
      <div className="signup-frame">
        <WelcomePanel />
        <div className="signup-side">
          <div className="signup-controls">{children}</div>
        </div>
      </div>
    </main>
  );
}
