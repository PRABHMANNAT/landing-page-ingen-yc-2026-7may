import { pageMeta } from "@/data/meta";

export const metadata = pageMeta(
  "Changelog",
  "Dated changes to iNGEN’s website, product preview and recruiter and student guides.",
);
export default function Page() {
  return (
    <main>
      <article className="wrap prose">
        <span className="label">Company / Website updates</span>
        <h1>Changelog</h1>
        <section>
          <time className="tag" dateTime="2026-12-18">
            18 Dec 2026
          </time>
          <h2>Review a sample file</h2>
          <p>
            The <a href="/demo">interactive preview</a> now lets you change
            roles and inspect the sources behind a claim.{" "}
            <a href="/students">FORGE</a> has its own student page.
          </p>
        </section>
        <section>
          <time className="tag" dateTime="2026-11-16">
            16 Nov 2026
          </time>
          <h2>Guides and signup fixes</h2>
          <p>
            Added practice steps to the <a href="/resources">guides</a> and
            fixed a crash on the waitlist page. Signup errors now explain when a
            request could not be saved.
          </p>
        </section>
      </article>
    </main>
  );
}
