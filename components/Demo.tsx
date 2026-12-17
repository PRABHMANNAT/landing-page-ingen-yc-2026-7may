"use client";
import { useState, useRef, useEffect } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  FolderOpen,
  Search,
  X,
} from "lucide-react";
import "./demo.css";

const cases = [
  {
    role: "Founding full-stack engineer, Sydney",
    skills: "TypeScript · React · Node.js",
    proof: [
      [
        "Built a checkout API",
        "GH-1432",
        "Merged change adds a payment endpoint and a retry test.",
      ],
      [
        "Shipped a React dashboard",
        "PR-208",
        "The release includes a working order history view.",
      ],
      [
        "Led the rollout",
        "REF-04",
        "The release notes don’t identify a rollout lead.",
      ],
    ],
  },
  {
    role: "Data analyst, remote",
    skills: "SQL · Python · Reporting",
    proof: [
      [
        "Built a sales dashboard",
        "BI-342",
        "A published report breaks down sales by region.",
      ],
      [
        "Cleaned order data",
        "SQL-18",
        "The query removes duplicate order IDs before aggregation.",
      ],
      ["Owned forecasting", "REF-12", "The report describes past orders only."],
    ],
  },
  {
    role: "ML intern",
    skills: "Python · Model evaluation",
    proof: [
      [
        "Trained a classifier",
        "NB-120",
        "The notebook includes a fitted baseline model.",
      ],
      [
        "Tested on held-out data",
        "GH-922",
        "The test script loads a separate evaluation set.",
      ],
      [
        "Deployed the model",
        "REF-08",
        "No deployment record accompanies the notebook.",
      ],
    ],
  },
];
const people = [
  ["Aarav Rao", "AR"],
  ["June Park", "JP"],
  ["Sam Ellis", "SE"],
];
const samples = [
  [
    "Subscription portal",
    "PR-219",
    "Pull request adds the plan selection form.",
  ],
  [
    "Cohort analysis",
    "SQL-21",
    "A query groups returning customers by signup month.",
  ],
  [
    "Feature extraction",
    "NB-190",
    "The notebook normalises inputs before training.",
  ],
];
const reviews = [
  [
    "API integration tests",
    "GH-518",
    "A fixture checks invalid checkout requests.",
  ],
  [
    "Inventory report",
    "BI-431",
    "The report highlights stock changes by region.",
  ],
  [
    "Model comparison",
    "NB-145",
    "A notebook compares two baselines on the same examples.",
  ],
];
export default function Demo() {
  const [value, change] = useState(cases[0].role);
  const [run, set] = useState({ id: 0, text: cases[0].role, index: 0 });
  const [selected, select] = useState(0);
  const [source, show] = useState<string[] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => {
    try {
      const prompt = sessionStorage.getItem("ingen.preview");
      if (prompt) {
        change(prompt);
        search(prompt);
        sessionStorage.removeItem("ingen.preview");
      }
    } catch {}
    return () => clearTimeout(timer.current);
  }, []);
  function search(text: string) {
    clearTimeout(timer.current);
    if (!text.trim()) return;
    const index = /analyst|data|sql/i.test(text)
      ? 1
      : /intern|machine learning|\bml\b/i.test(text)
        ? 2
        : 0;
    set((old) => ({ id: old.id + 1, text: text.trim(), index }));
    select(0);
  }
  const current = cases[run.index];
  const claims = [current.proof, [samples[run.index]], [reviews[run.index]]];
  return (
    <div className="demo" aria-label="Interactive example" role="group">
      <div className="filetop">
        <span className="label">
          <FolderOpen size={18} aria-hidden /> Evidence file
        </span>
        <span className="label">Sample · 0{run.index + 1}</span>
      </div>
      <div className="folder">
        <form
          className="role"
          onSubmit={(e) => {
            e.preventDefault();
            search(value);
          }}
        >
          <Search size={19} aria-hidden />
          <input
            aria-label="Enter a role to preview"
            value={value}
            required
            maxLength={95}
            placeholder="Enter a role"
            onChange={(e) => {
              const text = e.target.value;
              change(text);
              clearTimeout(timer.current);
              timer.current = setTimeout(() => search(text), 450);
            }}
          />
          <button aria-label="Run sample search">
            <ArrowRight size={20} />
          </button>
        </form>
        <div className="presets">
          {cases.map(({ role }, i) => (
            <button
              key={role}
              aria-pressed={value === role}
              onClick={() => {
                change(role);
                search(role);
              }}
            >
              {role}
            </button>
          ))}
        </div>
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {run.id > 0 && "Search " + run.id + ". "}
          {run.text}. Three sample candidates. Two verified claims and one claim
          without evidence for Aarav Rao.
        </div>
        <div key={run.id} className={run.id ? "results replay" : "results"}>
          <div className="brief">
            <span className="tag">Role brief</span>
            <span>{current.skills}</span>
          </div>
          <div className="sheet">
            {people.map(([name, initials], i) => (
              <div key={name} className="candidate">
                <h3>
                  <button
                    aria-expanded={selected === i}
                    aria-controls={"candidate" + i}
                    onClick={() => select(selected === i ? -1 : i)}
                  >
                    <span className="avatar" aria-hidden>
                      {initials}
                    </span>
                    {name}
                    <span className="count">
                      {i ? "1 source" : "3 sources"}
                    </span>
                    <ChevronDown size={17} aria-hidden />
                  </button>
                </h3>
                <div
                  hidden={selected !== i}
                  id={"candidate" + i}
                  className="claims"
                >
                  {claims[i].map(([claim, id, detail], j) => (
                    <div
                      key={id}
                      className={"claim " + (j === 2 ? "unsupported" : "")}
                    >
                      <span>{claim}</span>
                      <button
                        className="cite"
                        aria-label={"View source " + id}
                        onClick={() => {
                          show([claim, id, detail]);
                          dialog.current?.showModal();
                        }}
                      >
                        [{id}]
                      </button>
                      <b className="stamp">
                        {j === 2 ? (
                          <>
                            <X size={13} /> No evidence
                          </>
                        ) : (
                          <>
                            <Check size={14} strokeWidth={2.6} /> Verified
                          </>
                        )}
                      </b>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <dialog ref={dialog} className="source" aria-label="Sample evidence">
        <button
          aria-label="Close evidence"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <span className="label">Sample record / {source?.[1]}</span>
        <h3>{source?.[0]}</h3>
        <p>{source?.[2]}</p>
      </dialog>
    </div>
  );
}
