import "../product.css";
import { pageMeta } from "@/data/meta";
import FeaturesShell from "@/components/features/FeaturesShell";
export const metadata = pageMeta(
  "Features",
  "Explore hiring workflows with Aristotle and Sherlock, or build your FORGE student profile.",
);
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  const initialStudent = (await searchParams).view === "student";
  return (
    <main>
      <div className="features">
        <FeaturesShell initialStudent={initialStudent} />
      </div>
    </main>
  );
}
