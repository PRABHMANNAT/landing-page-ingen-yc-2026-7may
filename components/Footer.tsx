"use client";

import Link from "next/link";
import Logo from "./Logo";
import PolicyLinks from "./PolicyLinks";
import { useAudience } from "./AudienceContext";

type FooterGroup = { title: string; links: [label: string, href: string][] };

const recruiterGroups: FooterGroup[] = [
  {
    title: "Platform",
    links: [
      ["Dashboard", "/resources/dashboard"],
      ["Aristotle", "/resources/aristotle"],
      ["Sherlock", "/resources/sherlock"],
      ["Interviews", "/resources/interviews"],
      ["Settings", "/resources/settings"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Docs", "/resources"],
      ["Pricing", "/pricing"],
      ["Hiring playbook", "/resources#hiring-playbook"],
      ["Proof scoring guide", "/resources#proof-scoring"],
      ["Partners", "/resources#partners"],
      ["Help Center", "/resources/help"],
    ],
  },
  {
    title: "Security & Legal",
    links: [
      ["Trust Center", "/trust"],
      ["AI Audit Center", "/resources/ai-audit"],
      ["Privacy Choices", "/cookies"],
      ["Data handling", "/privacy"],
    ],
  },
];

const studentGroups: FooterGroup[] = [
  {
    title: "Platform",
    links: [
      ["Roadmap (Aristotle)", "/resources/roadmap"],
      ["Jobs (Columbus)", "/resources/jobs"],
      ["Manage Profile", "/resources/profile"],
      ["Collections", "/resources/collections"],
      ["Chrome Extension", "/resources/extension"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Docs", "/resources/docs"],
      ["Pricing", "/pricing"],
      ["Roadmap Library", "/resources/roadmap-library"],
      ["Sample Profiles", "/resources/sample-profiles"],
      ["Interview Prep", "/resources/interview-prep"],
      ["Help Center", "/resources/help"],
    ],
  },
  {
    title: "For Students",
    links: [
      ["Student access", "/resources/student-access"],
      ["Campus ambassadors", "/resources/ambassadors"],
      ["Referral", "/resources/referrals"],
      ["Discord community", "/resources/community"],
      ["Study guides", "/resources/study-guides"],
    ],
  },
];

export default function Footer() {
  const { audience } = useAudience();
  const groups = [
    ...(audience === "student" ? studentGroups : recruiterGroups),
    {
      title: "Get Started",
      links: [
        ["Join early access", "/signup"],
        ["Log in", "/login"],
        ["About", "/about"],
        ["Changelog", "/changelog"],
        ["Contact", "mailto:contact@ingenworkspace.com"],
        ["Book a demo", "/book-demo"],
        [
          "Try the live preview",
          audience === "student" ? "/demo?view=student" : "/demo",
        ],
      ],
    } satisfies FooterGroup,
  ];

  return (
    <footer className="relative overflow-hidden bg-brand-deep text-white">
      <div className="footer-inner">
        <div className="footer-links">
          {groups.map(({ title, links }) => (
            <div key={title}>
              <h2 className="mb-4">{title}</h2>
              <ul className="text-[15px]">
                {links.map(([label, href]) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-white/85 hover:text-white hover:underline"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none mt-10 select-none font-display text-[clamp(68px,16vw,180px)] leading-none tracking-tightest text-white/30 wordmark"
        >
          iNGEN
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-5 text-xs text-white/75">
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/" aria-label="iNGEN home">
              <Logo light />
            </Link>
            <span>© 2026 iNGEN · Proof-first hiring</span>
          </div>
          <PolicyLinks />
          <p className="w-full text-white/80">
            Product names and logos are trademarks of their owners.
          </p>
        </div>
      </div>
    </footer>
  );
}
