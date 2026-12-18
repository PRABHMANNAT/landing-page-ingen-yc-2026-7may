import {
  ClipboardList,
  Search,
  Files,
  ScanLine,
  MessagesSquare,
  ListChecks,
  Users,
  PanelsTopLeft,
} from "lucide-react";
import { SHOW_UNVERIFIED } from "@/data/flags";
import { Track } from "../ToolMarquee";
export default function TrustBar() {
  return (
    <section className="tools plan-tools">
      <h2>From opening a role to reviewing a shortlist</h2>
      <Track
        icons={[
          ClipboardList,
          Search,
          Files,
          ScanLine,
          MessagesSquare,
          ListChecks,
          Users,
          PanelsTopLeft,
        ]}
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
