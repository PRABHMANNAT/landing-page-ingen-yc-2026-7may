import {
  Infinity as Context,
  HeartHandshake,
  MessagesSquare,
  SlidersHorizontal,
  ArrowUpRight,
} from "lucide-react";
const principles = [
  [
    Context,
    "Context-aware AI.",
    "Start with a role brief. Aristotle uses the outcomes and constraints you describe to organise a search around the work your team needs.",
  ],
  [
    HeartHandshake,
    "Ethical AI & data use.",
    "Check the original source, give candidates a chance to clarify gaps and keep the final hiring decision with your team.",
  ],
  [
    MessagesSquare,
    "Expert, accessible support.",
    "Use the field guides for worked examples or contact the team with a question about your workspace.",
  ],
  [
    SlidersHorizontal,
    "Extreme flexibility.",
    "Start with one role. Compare monthly and yearly billing, then add seats or a proof review agent as your workload changes.",
  ],
] as const;
export default function Platform() {
  return (
    <>
      <section className="platform-offer product-wrap">
        <div>
          <h2>Agentic Recruiting Platform</h2>
          <p>
            Bring sourcing, application review and interview planning together
            with Aristotle and Sherlock.
          </p>
          <div>
            <a
              className="btn"
              href="mailto:contact@ingenworkspace.com?subject=iNGEN%20Business%20plan"
            >
              Speak to Sales <ArrowUpRight size={17} />
            </a>
            Custom pricing
          </div>
        </div>
        <div className="platform-orbit">
          <div className="planet" />
          {["Sourcing", "Application Review", "Interview Notes", "Reports"].map(
            (label) => (
              <span key={label}>{label}</span>
            ),
          )}
        </div>
      </section>
      <section className="plan-benefits product-wrap">
        <h2>
          What we guarantee <span>no matter the plan.</span>
        </h2>
        <div>
          {principles.map(([Icon, title, body], i) => (
            <div key={title}>
              <Icon aria-hidden />
              <span aria-hidden>0{i + 1}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
