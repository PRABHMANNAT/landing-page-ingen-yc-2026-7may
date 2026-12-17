import { pageMeta } from "@/data/meta";
import { SHOW_UNVERIFIED } from "@/data/flags";
export const metadata = pageMeta(
  "About",
  "Why iNGEN brings evidence into hiring and helps students document their projects.",
);
export default function Page() {
  return (
    <main>
      <article className="wrap prose">
        <span className="label">Company / About iNGEN</span>
        <h1>
          Why we built <em>iNGEN</em>
        </h1>
        <p className="lead">
          A strong application can leave a simple question unanswered. What did
          this person actually build?
        </p>
        <h2>Start with one change</h2>
        <p>
          Imagine two people who worked on the same checkout page. One designed
          the form. The other made sure a network retry couldn’t charge a
          customer twice.
        </p>
        <p>
          Both can write “built checkout” on a resume. A design file or a test
          makes the difference clear and gives an interviewer a better question.
        </p>
        <h2>Both sides of the interview</h2>
        <p>
          We built iNGEN so hiring teams can trace a claim to the work behind
          it. FORGE helps students explain their part in a project before they
          apply.
        </p>
        {SHOW_UNVERIFIED && (
          <>
            {/* TODO(prabh): real data */}
            {/* Founder note */}
          </>
        )}
        {SHOW_UNVERIFIED && (
          <>
            {/* TODO(prabh): real data */}
            {/* Team profiles */}
          </>
        )}
        <p>
          iNGEN is operated by INGEN LABS PTY LTD.{" "}
          <a href="mailto:contact@ingenworkspace.com">Contact the team</a>.
        </p>
      </article>
    </main>
  );
}
