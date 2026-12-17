import { pageMeta } from "@/data/meta";
import Home from "@/components/Home";
export const metadata = pageMeta(
  "",
  "Review work samples, trace resume claims to their sources and plan interviews with iNGEN.",
);
export default function Page() {
  return (
    <main>
      <Home />
    </main>
  );
}
