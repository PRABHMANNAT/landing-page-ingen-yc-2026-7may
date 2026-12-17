"use client";
import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
const questions = [
  [
    "Who is iNGEN for?",
    "Founders and hiring teams can review work against a role. Students can use FORGE to build and share a project portfolio.",
  ],
  [
    "What does a verified claim mean?",
    "The cited work supports that specific claim. A merged change can show who wrote code without showing who led the project.",
  ],
  [
    "What if someone’s work is private?",
    "Ask for a redacted sample or a walkthrough. Missing public evidence is a question to discuss, never a reason to reject someone.",
  ],
  [
    "Who makes the hiring decision?",
    "Your team does. Aristotle drafts a brief and Sherlock organises evidence. A reviewer checks the sources before deciding.",
  ],
  [
    "Can I correct a report?",
    "Yes. Email contact@ingenworkspace.com with the role and the item you want to review. Leave private files out of the message.",
  ],
  [
    "How do I get early access?",
    "Join the waitlist with your email. We’ll contact you about access. Joining is free and requires no payment details.",
  ],
];
const students = [
  [
    "What is FORGE?",
    "FORGE is a student workspace for planning projects and preparing applications. Save the work you want to share, then choose the examples that fit each role.",
  ],
  [
    "How does the roadmap work?",
    "Tell Aristotle your target role and weekly study time. Use the suggested milestones to plan a small project.",
  ],
  [
    "How does job discovery work?",
    "Columbus suggests jobs based on your target role and work samples. Open the employer’s listing to check requirements, location and application dates.",
  ],
  [
    "What should I put in my profile?",
    "Explain what you built, your contribution and one decision you made. Link to a sample you have permission to share.",
  ],
  [
    "Can I keep different applications separate?",
    "Yes. Use Collections to group jobs, notes and work samples by role. You can keep a different version of your profile with each application.",
  ],
  [
    "What does readiness mean?",
    "It highlights skills to practise. A hiring team still reviews your work and makes its own decision.",
  ],
];
export default function FAQ({ student = false }: { student?: boolean }) {
  const resources = student
    ? [
        ["Plan your first project", "/resources/roadmap"],
        ["Prepare a work sample", "/resources/profile"],
        ["Ask about student access", "/resources/student-access"],
      ]
    : [
        ["Read the hiring playbook", "/resources#hiring-playbook"],
        ["See how proof is reviewed", "/trust"],
        ["Contact the team", "mailto:contact@ingenworkspace.com"],
      ];
  return (
    <section className="section home-faq">
      <div className="wrap split">
        <div>
          <span className="label">Frequently asked questions</span>
          <h2>
            {student ? "FORGE questions, answered" : "Your questions, answered"}
          </h2>
          <p>
            {student
              ? "Explore roadmaps, job matches and your proof profile."
              : "Learn how Aristotle and Sherlock fit into your hiring workflow."}
          </p>
          <a
            className="btn primary"
            style={{ marginTop: 24 }}
            href={student ? "/signup" : "/book-demo"}
          >
            {student ? "Join early access" : "Book a demo"}
          </a>
          <nav
            className="faq-resources"
            aria-label="Further reading and support"
          >
            {resources.map(([text, url]) => (
              <a href={url} key={url}>
                {text}
                <ArrowUpRight aria-hidden />
              </a>
            ))}
          </nav>
        </div>
        <Questions items={student ? students : questions} />
      </div>
    </section>
  );
}
export function Questions({ items }: { items: string[][] }) {
  const [active, set] = useState<number | null>(0);
  return (
    <div className="questions">
      {items.map(([q, a], i) => {
        const open = active === i;
        return (
          <div className="question" key={q}>
            <h3>
              <button
                id={"q" + i}
                aria-expanded={open}
                aria-controls={"a" + i}
                onClick={() => set(open ? null : i)}
              >
                {q}
                <Plus aria-hidden />
              </button>
            </h3>
            <div
              id={"a" + i}
              role="region"
              aria-labelledby={"q" + i}
              className="answer"
            >
              <div>
                <p>{a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
