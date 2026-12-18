import "../product.css";
import "./plans.css";
import { pageMeta } from "@/data/meta";
import PricingShell from "@/components/pricing/PricingShell";

export const metadata = pageMeta(
  "Recruiter pricing",
  "Compare iNGEN plans, calculate a seat estimate and review monthly or yearly pricing.",
);
export default function Page() {
  return (
    <main>
      <div className="pricing">
        <PricingShell />
      </div>
    </main>
  );
}
