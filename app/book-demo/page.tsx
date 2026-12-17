import { share } from "@/data/meta";
export const metadata = {
  openGraph: share("Book a demo — iNGEN"),
  title: "Book a demo — iNGEN",
  description:
    "Schedule an iNGEN walkthrough or watch a two-minute sample review from role brief to interview.",
};
export default function Book() {
  const raw = process.env.NEXT_PUBLIC_CAL_LINK?.trim();
  const url =
    raw && /^https:\/\/(?:www\.)?(?:cal\.com|calendly\.com)\/[^/]/i.test(raw)
      ? raw
      : null;
  return (
    <main className="wrap booking split">
      <div>
        <span className="label">iNGEN / Product tour</span>
        <h1>Book a demo</h1>
        <p>
          {url
            ? "Choose a time to walk through a role with our team."
            : "Watch a two-minute review of a sample candidate. Email us to arrange a walkthrough for your team."}
        </p>
        <a
          className="btn primary"
          href="mailto:contact@ingenworkspace.com?subject=iNGEN%20demo"
        >
          Email us
        </a>
      </div>
      {url ? (
        <iframe
          src={url}
          title="Schedule your iNGEN demo"
          height="720"
          width="100%"
        />
      ) : (
        <div>
          <video
            controls
            playsInline
            preload="metadata"
            width="1280"
            height="720"
            aria-label="Two-minute silent walkthrough with on-screen text"
            src="/walkthrough.mp4"
          />
          <details>
            <summary>Read the walkthrough</summary>
            <p>
              Aristotle turns a Sydney engineering role into a brief for a
              checkout service. Look for API work and tests. Compare two
              samples. Open A. Rao’s merged payment change, GH-1432. Sherlock
              links the endpoint and retry test to the author. Rollout ownership
              is unclear. Ask how the code handles a timeout and who decided
              when to ship. Let the candidate correct the record before your
              team decides.
            </p>
          </details>
        </div>
      )}
    </main>
  );
}
