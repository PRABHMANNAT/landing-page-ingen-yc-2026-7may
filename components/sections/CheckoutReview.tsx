"use client";
import { useState } from "react";
import { GitPullRequest, ArrowUpRight } from "lucide-react";
import styles from "./WorkspaceShowcase.module.css";
export default function CheckoutReview() {
  const [question, setQuestion] = useState(false);
  return (
    <aside className={styles.preview} aria-label="Example Sherlock review">
      <div className={styles.reviewHead}>
        <GitPullRequest size={19} aria-hidden />
        <b>Checkout service</b>
        <span>Example</span>
      </div>
      <div className={styles.switcher} role="group" aria-label="Review detail">
        {["Evidence", "Interview question"].map((name, i) => (
          <button
            type="button"
            key={name}
            aria-pressed={question === !!i}
            onClick={() => setQuestion(!!i)}
          >
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <div key={String(question)} className={styles.finding}>
          {question ? (
            <>
              <strong>
                What if the first payment succeeds but the connection drops?
              </strong>
              <p>
                Ask how they tested a retry without charging the customer twice.
              </p>
            </>
          ) : (
            <>
              <strong>Prevent duplicate payments</strong>
              <p>
                The candidate added a request ID and a test that sends the same
                payment twice.
              </p>
            </>
          )}
        </div>
      </div>
      <a href="/resources/sherlock">
        How Sherlock checks a claim <ArrowUpRight size={16} aria-hidden />
      </a>
    </aside>
  );
}
