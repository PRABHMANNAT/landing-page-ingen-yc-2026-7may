"use client";

import { Check, ArrowDown, ArrowUpRight } from "lucide-react";

type Cycle = "monthly" | "yearly";

export const PLANS = [
  {
    name: "Explorer",
    description: "Explore one role on your own.",
    monthly: 0,
    yearly: 0,
    period: "free forever",
    cta: "Join early access",
    ctaHref: "/signup",
    features: [
      "1 active role",
      "25 candidate searches / month",
      "Aristotle role-brief drafts",
      "Manual proof verification",
      "Single workspace",
    ],
  },
  {
    name: "Starter",
    description: "Run several searches on your own.",
    monthly: 49,
    yearly: 41,
    period: "per seat / month",
    cta: "Join early access",
    ctaHref: "/signup",
    features: [
      "5 active roles per seat",
      "1,000 searches / seat / month",
      "Basic Sherlock proof checks",
      "GitHub + work-history signals",
      "CSV export",
      "Email outreach sequencing",
    ],
  },
  {
    name: "Growth",
    description: "Review candidates with your team.",
    monthly: 99,
    yearly: 84,
    period: "per seat / month",
    cta: "Join early access",
    ctaHref: "/signup",
    popular: true,
    features: [
      "Unlimited roles per seat",
      "Unlimited Aristotle searches",
      "Advanced GitHub and project checks",
      "Shared team workspaces",
      "Shared candidate collections",
      "Outreach with reply detection",
      "Interview preparation",
    ],
  },
  {
    name: "Business",
    description: "Plan a wider rollout with us.",
    monthly: null,
    yearly: null,
    period: "Tailored to your organisation",
    cta: "Contact sales",
    ctaHref:
      "mailto:contact@ingenworkspace.com?subject=iNGEN%20Business%20plan",
    features: ["Talk to us about security reviews and SSO"],
  },
] as const;

const highlights = [
  [
    "Try a single search brief.",
    "Run several searches on your own.",
    "Source across multiple roles with your team.",
    "Plan a wider sourcing rollout.",
  ],
  [
    "Manual proof review",
    "Basic Sherlock checks",
    "Advanced project checks",
    "Custom review criteria",
  ],
  [
    "Manual outreach",
    "100 sequenced emails per month",
    "Unlimited email sequencing",
    "Discuss outreach channels",
  ],
];
export default function PricingCards({
  cycle,
  category,
}: {
  cycle: Cycle;
  category: number;
}) {
  return (
    <section aria-label="Recruiter plans" className="product-wrap">
      <div className="plans-grid">
        {PLANS.map((plan, index) => {
          const popular = "popular" in plan && plan.popular;
          const price = plan[cycle];
          return (
            <article
              className={"tier" + (popular ? " featured-tier" : "")}
              key={plan.name}
            >
              <div className="tier-summary">
                <div className="tier-header">
                  <h2>{plan.name}</h2>
                  {popular && <span className="pick">Popular</span>}
                </div>

                <div className="tier-rate" aria-live="polite">
                  {price === null ? (
                    <strong>Custom</strong>
                  ) : (
                    <span
                      className="rolling"
                      role="img"
                      aria-label={"$" + price}
                    >
                      <span aria-hidden>$</span>
                      {String(price)
                        .split("")
                        .map((digit, i) => (
                          <span aria-hidden key={i}>
                            <b key={digit}>{digit}</b>
                          </span>
                        ))}
                    </span>
                  )}
                  <small>
                    {price === 0 || price === null
                      ? plan.period
                      : "per seat / month · billed " +
                        (cycle === "yearly" ? "annually" : "monthly")}
                  </small>
                </div>
              </div>
              <a
                href={plan.ctaHref}
                className={popular ? "btn primary" : "btn"}
              >
                {plan.cta}
                <ArrowUpRight aria-hidden />
              </a>
              <p>{highlights[category]?.[index] ?? plan.description}</p>
              <ul>
                {plan.features.map((f) => (
                  <li key={f}>
                    <Check aria-hidden size={16} />
                    {f}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
      <nav aria-label="More pricing details" className="price-jumps">
        <a href="#estimate" className="product-link">
          Estimate your cost <ArrowDown size={16} aria-hidden />
        </a>
        <a href="#compare" className="product-link">
          Compare plans <ArrowDown size={16} aria-hidden />
        </a>
      </nav>
    </section>
  );
}
