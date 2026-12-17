import "../product.css";
import { pageMeta } from "@/data/meta";
import FeaturesShell from "@/components/features/FeaturesShell";
export const metadata = pageMeta(
  "Features",
  "Explore hiring workflows with Aristotle and Sherlock, or build your FORGE student profile.",
);
export default function Page() {
  return (
    <main>
      <div className="features">
        <FeaturesShell />
      </div>
    </main>
  );
}
