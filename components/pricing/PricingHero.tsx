import AnnouncementBar from "../AnnouncementBar";
export type BillingProps = {
  cycle: "monthly" | "yearly";
  onCycleChange: (cycle: "monthly" | "yearly") => void;
};
const options = [
  [
    "Sourcing",
    "Find candidates for an open role",
    "Compare active roles and monthly searches. Every plan includes Aristotle role briefs.",
  ],
  [
    "Application Review",
    "Review the work behind each claim",
    "Compare manual checks, linked sources and team review options.",
  ],
  [
    "Outreach",
    "Plan a personal follow-up",
    "Compare email sequencing and reply tracking for your shortlist.",
  ],
  [
    "All agents",
    "Choose the right tools for your team",
    "Compare the full workspace. Optional Sherlock agents cost $199 per month on eligible plans.",
  ],
];
export default function PricingHero({
  category,
  onCategory,
  ...props
}: BillingProps & { category: number; onCategory: (value: number) => void }) {
  return (
    <section className="pricing-intro">
      <AnnouncementBar />
      <h1>Pay for what you use.</h1>
      <div
        className="plan-options"
        role="group"
        aria-label="Compare by feature"
      >
        {options.map(([label], i) => (
          <button
            aria-pressed={category === i}
            onClick={() => onCategory(i)}
            key={label}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="plan-intent product-wrap" aria-live="polite">
        <div>
          <strong>{options[category][1]}</strong>
          <p>{options[category][2]}</p>
        </div>
        <BillingToggle {...props} />
      </div>
    </section>
  );
}
export function BillingToggle({ cycle, onCycleChange }: BillingProps) {
  return (
    <div
      className="cycle"
      role="group"
      aria-label="Billing cycle"
      data-cycle={cycle}
    >
      <button
        type="button"
        aria-pressed={cycle === "monthly"}
        onClick={() => onCycleChange("monthly")}
      >
        Monthly
      </button>
      <button
        type="button"
        aria-pressed={cycle === "yearly"}
        onClick={() => onCycleChange("yearly")}
      >
        Yearly <span>Save 15%+</span>
      </button>
    </div>
  );
}
