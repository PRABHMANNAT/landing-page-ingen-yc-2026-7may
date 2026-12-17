import { pageMeta } from "@/data/meta";
import Home from "@/components/Home";
export const metadata = pageMeta(
  "FORGE for students",
  "Plan your learning, show your work and scout relevant jobs with FORGE.",
);
export default function Page() {
  return (
    <main>
      <Home student />
    </main>
  );
}
