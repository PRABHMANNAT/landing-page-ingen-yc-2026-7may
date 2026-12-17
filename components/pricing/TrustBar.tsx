import { SHOW_UNVERIFIED } from "@/data/flags";
import { Track } from "../ToolMarquee";
export default function TrustBar() {
  return (
    <section className="tools">
      <h2>Proof-first hiring for startup teams</h2>
      <Track
        items={[
          "Role planning",
          "Candidate search",
          "Work samples",
          "Proof review",
          "Interview prep",
          "Shortlists",
          "Team review",
          "Hiring dashboard",
        ]}
      />
      {SHOW_UNVERIFIED && (
        <>
          {/* TODO(prabh): real data */}
          {/* Customer and pilot logos require written permission */}
        </>
      )}
    </section>
  );
}
