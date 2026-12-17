"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { PLANS } from "./PricingCards";

type Cell = boolean | string;

type Row = { label: string; tooltip?: string; cells: [Cell, Cell, Cell, Cell] };

type Group = { title: string; rows: Row[] };

const GROUPS: Group[] = [
  {
    title: "Workspace",
    rows: [
      {
        label: "Active roles",
        cells: ["1", "5 / seat", "Unlimited", "Unlimited"],
      },
      { label: "Team size", cells: ["1", "1", "Up to 25", "Custom"] },
      { label: "Shared collections", cells: [false, true, true, true] },
      { label: "Workspace branding", cells: [false, false, true, true] },
    ],
  },
  {
    title: "Search (Aristotle)",
    rows: [
      {
        label: "Searches / month",
        tooltip: "Aristotle ranks matches by evidence for the role.",
        cells: ["25", "1,000 / seat", "Unlimited", "Unlimited"],
      },
      { label: "Role-brief drafts", cells: [true, true, true, true] },
      { label: "Saved search alerts", cells: [false, true, true, true] },
      { label: "Custom proof rubrics", cells: [false, false, true, true] },
    ],
  },
  {
    title: "Proof data (Sherlock)",
    rows: [
      {
        label: "GitHub depth",
        cells: ["Basic", "Standard", "Deep", "Deep + custom"],
      },
      {
        label: "University + club agents",
        tooltip: "Verifies affiliations and leadership history.",
        cells: [false, false, true, true],
      },
      { label: "Work-history triangulation", cells: [false, true, true, true] },
      { label: "Citation export", cells: [false, true, true, true] },
    ],
  },
  {
    title: "ATS, CRM & exports",
    rows: [
      { label: "CSV export", cells: [true, true, true, true] },
      { label: "ATS connections", cells: ["—", "—", "—", "Discuss"] },
      { label: "Custom CRM", cells: ["—", "—", "—", "Discuss"] },
      { label: "API access", cells: ["—", "—", "—", "Discuss"] },
    ],
  },
  {
    title: "Outreach",
    rows: [
      {
        label: "Email sequencing",
        cells: [false, "100 / month", "Unlimited", "Unlimited"],
      },
      { label: "Reply detection", cells: [false, true, true, true] },
      { label: "Outreach channels", cells: ["—", "—", "—", "Discuss"] },
      { label: "AI-drafted follow-ups", cells: [false, false, true, true] },
    ],
  },
  {
    title: "Security & reporting",
    rows: [
      { label: "Security review", cells: ["—", "—", "—", "Discuss"] },
      { label: "SSO", cells: ["—", "—", "—", "Discuss"] },
      { label: "Provisioning", cells: ["—", "—", "—", "Discuss"] },
      { label: "Audit log", cells: ["—", "—", "—", "Discuss"] },
    ],
  },
  {
    title: "Support",
    rows: [
      { label: "Community + docs", cells: [true, true, true, true] },
      { label: "Email support", cells: [false, true, true, true] },
      { label: "Slack channel", cells: ["—", "—", "—", "Discuss"] },
      { label: "Account support", cells: ["—", "—", "—", "Discuss"] },
    ],
  },
];

export default function CompareTable() {
  const [active, setActive] = useState(1);
  return (
    <section id="compare" className="product-wrap comparison-block">
      <div className="product-heading">
        <span>Plan comparison</span>
        <h2>Compare plans and features.</h2>
        <p>
          Check role limits, search volume and the tools included with each
          plan.
        </p>
      </div>
      <label className="plan-choice">
        Select a plan
        <select
          value={active}
          onChange={(e) => setActive(Number(e.target.value))}
        >
          {PLANS.map(({ name }, i) => (
            <option key={name} value={i}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <div className="table-wrap">
        <table aria-label="Recruiter feature comparison">
          <thead>
            <tr>
              <th scope="col">Features</th>
              {PLANS.map((plan, i) => (
                <th key={plan.name} scope="col" data-active={active === i}>
                  {plan.name}
                  {"popular" in plan && <span className="pick">Popular</span>}
                  <a href={plan.ctaHref} className="btn">
                    {plan.cta}
                  </a>
                </th>
              ))}
            </tr>
          </thead>
          {GROUPS.map((group) => (
            <Category group={group} key={group.title} active={active} />
          ))}
        </table>
      </div>
    </section>
  );
}
function Category({ group, active }: { group: Group; active: number }) {
  const [expanded, setExpanded] = useState(true);
  return (
    <tbody>
      <tr>
        <th scope="rowgroup" colSpan={5}>
          <button
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            {group.title}
            <ChevronDown size={18} aria-hidden />
          </button>
        </th>
      </tr>
      {expanded &&
        group.rows.map((row) => (
          <tr key={row.label}>
            <th scope="row">
              {row.label}
              {row.tooltip && <small>{row.tooltip}</small>}
            </th>
            {row.cells.map((value, i) => (
              <td key={i} data-active={active === i}>
                {value === true ? (
                  <>
                    <Check size={18} aria-hidden />
                    <span className="sr-only">Included</span>
                  </>
                ) : value === false || value === "—" ? (
                  <>
                    <span aria-hidden>—</span>
                    <span className="sr-only">Not included</span>
                  </>
                ) : (
                  value
                )}
              </td>
            ))}
          </tr>
        ))}
    </tbody>
  );
}
