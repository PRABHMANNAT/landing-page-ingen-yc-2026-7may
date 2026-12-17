const steps = [
  [
    "Role brief",
    "Tell Aristotle what the new hire will own. Edit the requirements before searching.",
    "Founding full-stack engineer",
    [
      "First project|Build a checkout flow",
      "Required|API design and testing",
      "Optional|React experience",
    ],
  ],
  [
    "Search",
    "Compare projects against the brief. Shortlist candidates whose work you want to understand.",
    "Relevant work",
    [
      "Aarav Rao|Checkout service",
      "June Park|Subscription portal",
      "Sam Ellis|API integration tests",
    ],
  ],
  [
    "Proof scan",
    "Sherlock checks each claim against its source and flags anything the work leaves unclear.",
    "Aarav Rao · Checkout service",
    [
      "Payment API|Verified [GH-1432]",
      "Retry tests|Verified [PR-208]",
      "Rollout lead|No evidence",
    ],
  ],
  [
    "Interview pack",
    "Start with the gaps. Give the candidate a chance to explain a decision or correct the record.",
    "Interview questions",
    [
      "Ownership|Who decided when to ship?",
      "Reliability|What happens after a timeout?",
      "Testing|How did you test retries?",
    ],
  ],
] as const;
export default function Workflow() {
  return (
    <section className="workflow section" data-workflow>
      <div className="wrap pin split">
        <div>
          <span className="label">§03 — Workflow</span>
          <h2>How it works</h2>
          <ol>
            {steps.map(([name, copy], i) => (
              <li key={name}>
                <span className="tag">0{i + 1}</span>
                <div>
                  <h3>{name}</h3>
                  <p>{copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="frames">
          {steps.map(([name, , title, rows], i) => (
            <div key={name} className="panel frame">
              <span className="label">
                Sample file / 0{i + 1} — {name}
              </span>
              <h3>{title}</h3>
              {rows.map((row) => {
                const [k, v] = row.split("|");
                return (
                  <div key={k}>
                    <span className="tag">{k}</span>
                    <span
                      className={
                        v.startsWith("Verified")
                          ? "verified"
                          : v === "No evidence"
                            ? "error"
                            : ""
                      }
                    >
                      {v}
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
