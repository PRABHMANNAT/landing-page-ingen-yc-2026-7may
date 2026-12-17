import EditorialCover from "@/components/EditorialCover";
import { pageMeta } from "@/data/meta";

export const metadata = pageMeta(
  "Trust and candidate data",
  "See what counts as evidence, what reviewers ignore and how to see, correct or remove a report.",
);
export default function Page() {
  return (
    <main>
      <EditorialCover photo="trust" />
      <article className="wrap prose">
        <span className="label">Candidate guide</span>
        <h1>How we review proof</h1>
        <h2>Permission comes first</h2>
        <p>
          Ask the candidate before sharing their work. Explain the role, who
          will see the material and why. Use public GitHub changes, portfolio
          links and work history the candidate provides or authorises. Offer a
          private walkthrough if a project is confidential.
        </p>
        <h2>What a review covers</h2>
        <p>
          Compare the work with a specific role requirement. Check authorship,
          what changed and how the candidate tested the result. A missing source
          calls for a question. It says nothing about ability.
        </p>
        <p>
          Leave age, gender, photos, college brand, personality and social
          activity out of scoring. The hiring team checks the evidence and makes
          the decision.
        </p>
        <h2 id="requests">See, dispute or remove your data</h2>
        <p>
          Ask the recruiter for your report or email{" "}
          <a href="mailto:contact@ingenworkspace.com?subject=Candidate%20report">
            contact@ingenworkspace.com
          </a>
          . Include the role, hiring company and what you want to see, correct
          or remove. You can also withdraw permission. Please leave identity
          documents and private files out of the email.
        </p>
        <h2>Retention</h2>
        {/* TODO(prabh): confirm with legal — retention schedule, consent and dispute handling across jurisdictions */}
        <p>
          Our <a href="/privacy">privacy policy</a> covers active accounts and a
          reasonable period afterwards for legal, tax and operational needs. Ask
          the hiring team about its own retention period for your application.
        </p>
        <h2>Website data</h2>
        <p>
          The sample role runs in your browser. Joining the waitlist shares your
          email with iNGEN for access updates. We use Resend for email when
          configured. A booking provider receives details you submit through its
          calendar.
        </p>
        <h2>Security questions</h2>
        <p>
          <a href="mailto:contact@ingenworkspace.com?subject=Security%20review">
            Contact us
          </a>{" "}
          to request a security review, discuss SSO or report an issue.
        </p>
      </article>
    </main>
  );
}
