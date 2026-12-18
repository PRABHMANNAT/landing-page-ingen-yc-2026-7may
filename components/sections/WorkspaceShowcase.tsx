import {
  ArrowRight,
  ArrowUpRight,
  FileText,
  GitPullRequest,
  MessageSquare,
} from "lucide-react";
import { Track } from "../ToolMarquee";
import styles from "./WorkspaceShowcase.module.css";

export default function WorkspaceShowcase() {
  return (
    <section
      className={styles.section}
      aria-labelledby="workspace-showcase-title"
    >
      <div className={styles.banner}>
        <div className={styles.copy}>
          <p className={styles.brand}>Sherlock</p>
          <h2 id="workspace-showcase-title">
            How much of the project did they build?
          </h2>
          <p className={styles.description}>
            Sherlock automates the first pass through an application. It checks
            the résumé against project links and points you to the changes the
            candidate made.
          </p>
          <p className={styles.description}>
            If a team shipped a checkout together, you can see who wrote the
            retry logic and which questions to bring to the interview. Your team
            makes the call.
          </p>
          <div className={styles.actions}>
            <a className="btn primary" href="/signup">
              Book a demo <ArrowUpRight size={17} aria-hidden />
            </a>
            <a className={styles.learners} href="/students">
              For learners <ArrowRight size={17} aria-hidden />
            </a>
          </div>
        </div>

        <div className={styles.scene}>
          {/* Photo source: https://codesignal.com/wp-content/uploads/2026/10/codesignal-home-hero.webp */}
          <img
            className={styles.photo}
            src="/editorial/workspace-preview.webp"
            alt=""
            width={1400}
            height={753}
            loading="lazy"
            decoding="async"
          />
          <figure className={styles.preview}>
            <figcaption>Sample proof review</figcaption>
            <div className={styles.project}>
              <span className={styles.projectIcon}>
                <GitPullRequest size={18} aria-hidden />
              </span>
              <div>
                <strong>Library search</strong>
                <p>Frontend engineering</p>
              </div>
            </div>
            <ul className={styles.evidence}>
              <li>
                <FileText size={16} aria-hidden /> Project write-up
              </li>
              <li>
                <GitPullRequest size={16} aria-hidden /> Search fix and
                regression test
              </li>
            </ul>
            <div className={styles.question}>
              <MessageSquare size={16} aria-hidden />
              <p>
                <strong>Interview prompt</strong> How did you verify the fix?
              </p>
            </div>
          </figure>
        </div>
      </div>

      <div className={styles.platforms}>
        <p>Tools across hiring and learning</p>
        <Track />
      </div>
    </section>
  );
}
