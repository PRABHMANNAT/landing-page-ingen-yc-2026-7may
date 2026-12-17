import AnnouncementBar from "../AnnouncementBar";
export type BillingProps = {
  cycle: "monthly" | "yearly";
  onCycleChange: (cycle: "monthly" | "yearly") => void;
};
export default function PricingHero(props: BillingProps) {
  return (
    <section className="pricing-intro">
      <AnnouncementBar />
      <h1>Plans for hiring teams.</h1>
      <p>Start with one role for free. Add seats as your team grows.</p>
      <BillingToggle {...props} />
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
