import { pageMeta } from "@/data/meta";
import Demo from "@/components/Demo";
import Actions from "@/components/Actions";
import LiveDemo from "@/components/sections/LiveDemo";
import Compare from "@/components/Compare";
import Workflow from "@/components/Workflow";
export const metadata = pageMeta(
  "Interactive demo",
  "Explore the iNGEN workspace and try sample checks on resume claims.",
);
export default function Page() {
  return (
    <main>
      <LiveDemo />
      <section className="wrap secondary split" id="sample">
        <div>
          <span className="label">Interactive preview</span>
          <h1>Check a claim.</h1>
          <p>
            Choose a role or enter your own to run the closest of three sample
            reviews. Open a citation to see what the source supports.
          </p>
          <p>All examples are fictional. Your input stays in this browser.</p>
          <Actions />
        </div>
        <Demo />
      </section>
      <section className="section">
        <div className="wrap">
          <h2>Resume vs proof</h2>
          <Compare />
        </div>
      </section>
      <Workflow />
    </main>
  );
}
