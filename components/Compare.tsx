"use client";
import { useState, type CSSProperties } from "react";
import { ArrowLeftRight } from "lucide-react";
const claims = [
  [
    "Experienced in TypeScript",
    "Wrote the retry handler",
    "Commit 9ae4",
    "The change reuses a payment key when a request times out.",
  ],
  [
    "Built scalable APIs",
    "Added the checkout endpoint",
    "PR #1432",
    "The merged pull request includes a test for duplicate requests.",
  ],
  [
    "Launched a web app",
    "Published a working demo",
    "checkout.example",
    "The demo lets a reviewer submit a test order and see its receipt.",
  ],
  [
    "Won a hackathon",
    "Team reached the final",
    "Results sheet",
    "The team appears among the finalists. The record does not show a win.",
  ],
];
export default function Compare() {
  const [split, set] = useState(50);
  return (
    <div
      className="comparison"
      style={{ "--divide": split + "%" } as CSSProperties}
    >
      <div className="comparehead">
        <span className="label">Sample candidate / Aarav Rao</span>
        <span className="label">Full-stack engineer</span>
      </div>
      <div
        className="layers"
        onPointerDown={(event) => {
          if (
            (event.target as Element).closest("a") ||
            getComputedStyle(event.currentTarget.querySelector("input")!)
              .display === "none"
          )
            return;
          event.currentTarget.setPointerCapture(event.pointerId);
          event.currentTarget
            .querySelector("input")
            ?.focus({ preventScroll: true });
          const { left, width } = event.currentTarget.getBoundingClientRect();
          set(Math.round(((event.clientX - left) * 100) / width));
        }}
        onPointerMove={(event) => {
          if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
          const { left, width } = event.currentTarget.getBoundingClientRect();
          set(
            Math.max(
              0,
              Math.min(100, Math.round(((event.clientX - left) * 100) / width)),
            ),
          );
        }}
      >
        {[false, true].map((proof) => (
          <div
            className={proof ? "proof side" : "resume side"}
            key={String(proof)}
          >
            <h3>{proof ? "Proof" : "Resume"}</h3>
            {claims.map(([claim, work, chip], i) => (
              <div key={claim}>
                {proof ? (
                  <>
                    <span>{work}</span>
                    <a
                      onFocus={() => {
                        if (split > 55) set(50);
                      }}
                      onClick={(event) => {
                        event.currentTarget
                          .closest(".comparison")
                          ?.querySelector("details")
                          ?.setAttribute("open", "");
                      }}
                      href={"#source" + i}
                    >
                      {chip} [{i + 1}]
                    </a>
                  </>
                ) : (
                  claim
                )}
              </div>
            ))}
          </div>
        ))}
        <input
          type="range"
          min="0"
          max="100"
          value={split}
          onChange={(e) => set(+e.target.value)}
          aria-label="Resume and proof divider"
          aria-valuetext={split + "% resume, " + (100 - split) + "% proof"}
        />
        <span className="divider" aria-hidden>
          <ArrowLeftRight />
        </span>
      </div>
      <details className="sources">
        <summary>Source notes for this example</summary>
        {claims.map(([, , chip, note], i) => (
          <p key={chip} id={"source" + i}>
            <strong>
              [{i + 1}] {chip}
            </strong>{" "}
            — {note}
          </p>
        ))}
      </details>
    </div>
  );
}
