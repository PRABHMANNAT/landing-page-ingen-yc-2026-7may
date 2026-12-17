import { pageMeta } from "@/data/meta";
import PricingShell from "@/components/pricing/PricingShell";
import AnnouncementBar from "@/components/AnnouncementBar";
export const metadata = pageMeta(
  "Recruiter pricing",
  "Compare iNGEN plans, calculate a seat estimate and review monthly or yearly pricing.",
);
export default function Page() {
  return (
    <main>
      <div className="pricing">
        <AnnouncementBar />
        <PricingShell />
      </div>
    </main>
  );
}
