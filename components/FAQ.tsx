"use client";
import { useState, useId } from "react";
import { ChevronDown } from "lucide-react";
import { questions } from "@/data/questions";
import { Related } from "./Reading";
import "./reading.css";

export default function FAQ({
  student = false,
  view,
  items,
  pricing = false,
  showRelated = true,
}: {
  student?: boolean;
  view?: keyof typeof questions;
  pricing?: boolean;
  showRelated?: boolean;
  items?: string[][];
}) {
  const topic = view ?? (student ? "student" : "recruiter");
  return (
    <>
      <section className="reader-faq" aria-label="Frequently asked questions">
        <div>
          <h2>Frequently asked questions</h2>
          <Questions items={items ?? questions[topic]} />
        </div>
      </section>
      {showRelated && <Related student={student} pricing={pricing} />}
    </>
  );
}
export function Questions({ items }: { items: string[][] }) {
  const prefix = useId();
  const [active, set] = useState<number | null>(0);
  return (
    <div className="questions">
      {items.map(([q, a], i) => {
        const open = active === i;
        return (
          <div className="question" key={q}>
            <h3>
              <button
                id={prefix + "q" + i}
                aria-expanded={open}
                aria-controls={prefix + "a" + i}
                onClick={() => set(open ? null : i)}
              >
                {q}
                <ChevronDown size={20} aria-hidden />
              </button>
            </h3>
            <div
              id={prefix + "a" + i}
              role="region"
              aria-labelledby={prefix + "q" + i}
              className="answer"
            >
              <div>
                <p>{a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
