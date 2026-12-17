"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PLANS } from "./PricingCards";
import { BillingToggle, type BillingProps } from "./PricingHero";
const paidPlans = PLANS.filter(
  (plan) => plan.monthly !== null && plan.monthly > 0,
);
const money = (amount: number) => "$" + amount.toLocaleString("en-US");
export default function BillingGuide({ cycle, onCycleChange }: BillingProps) {
  const [planName, setPlanName] = useState("Starter");
  const [seats, setSeats] = useState(1);
  const plan =
    paidPlans.find((option) => option.name === planName) ?? paidPlans[0];
  const yearly = cycle === "yearly";
  const rate = plan[cycle] ?? 0;
  const total = rate * seats * (yearly ? 12 : 1);
  const saving = ((plan.monthly ?? 0) - (plan.yearly ?? 0)) * seats * 12;
  return (
    <section
      className="product-wrap seat-estimate"
      aria-labelledby="billing-guide"
      id="estimate"
    >
      <div className="product-heading">
        <span>Seat calculator</span>
        <h2 id="billing-guide">What will your team pay?</h2>
        <p>
          Count everyone who needs to search or review candidates. Compare the
          cost of Starter and Growth for your team.
        </p>
        <p>
          Yearly billing covers twelve months at the discounted rate. For a
          larger rollout, ask about Business.
        </p>
        <a href="/resources/student-access" className="product-link">
          Student access guide <ArrowUpRight size={17} aria-hidden />
        </a>
      </div>
      <div className="cost-surface">
        <div className="cost-card">
          <h3>Calculate a seat estimate</h3>
          <BillingToggle cycle={cycle} onCycleChange={onCycleChange} />
          <div className="cost-fields">
            <label>
              Plan
              <select
                value={planName}
                onChange={(e) => setPlanName(e.target.value)}
              >
                {paidPlans.map((p) => (
                  <option key={p.name}>{p.name}</option>
                ))}
              </select>
            </label>
            <label>
              Seats
              <select
                value={seats}
                onChange={(e) => setSeats(Number(e.target.value))}
              >
                {Array.from({ length: 25 }, (_, i) => (
                  <option key={i}>{i + 1}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="estimate-total" aria-live="polite">
            <p>
              <strong>{money(total)}</strong> per {yearly ? "year" : "month"}
            </p>
            <span>
              {yearly
                ? "You save " + money(saving) + " per year."
                : "Save " + money(saving) + " a year with yearly billing."}
            </span>
          </div>
          <small>Estimate excludes taxes and add-ons.</small>
        </div>
      </div>
    </section>
  );
}
