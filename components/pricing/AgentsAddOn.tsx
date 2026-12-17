import {
  Check,
  GitPullRequest,
  FolderCheck,
  ListChecks,
  ChartColumn,
  ArrowUpRight,
} from "lucide-react";
const features = [
  "Review GitHub commits and pull requests",
  "Check university and club contributions",
  "Compare work history with linked public sources",
  "Draft outreach with source citations",
  "Prepare shortlists for team review",
  "Manage agent permissions and review activity",
];
const examples = [
  [ListChecks, "Project manager", "4 open roles · 12 candidates to review"],
  [ChartColumn, "Data analyst", "Checking SQL projects on GitHub"],
  [GitPullRequest, "Software engineer", "Sherlock score · 92 / 100"],
  [FolderCheck, "Ready for review", "3 profiles · Review before outreach"],
] as const;
export default function AgentsAddOn() {
  return (
    <section className="product-wrap agent-addon">
      <div className="agent-screen">
        <div className="glass">
          <div className="agent-title">
            <span className="lights" aria-hidden>
              <i />
              <i />
              <i />
            </span>
            Sample activity
          </div>
          {examples.map(([Icon, name, note]) => (
            <div key={name} className="agent-row">
              <Icon size={21} aria-hidden />
              <div>
                <b>{name}</b>
                <span>{note}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="product-heading">
        <span>Optional add-on</span>
        <h2>Sherlock Agents</h2>
        <p>
          Check work samples across several roles at once. Your team reviews the
          evidence before contacting candidates.
        </p>
        <div className="agent-rate">
          <strong>$199</strong> per agent / month
        </div>
        <small>Available on Starter, Growth and Business.</small>
        <ul>
          {features.map((f) => (
            <li key={f}>
              <Check size={16} aria-hidden />
              {f}
            </li>
          ))}
        </ul>
        <a href="/signup" className="btn primary">
          Join early access <ArrowUpRight aria-hidden />
        </a>
      </div>
    </section>
  );
}
