import { ArrowUpRight } from "lucide-react";
export default function AnnouncementBar() {
  return (
    <a href="/demo" className="announce status-pill glass">
      <span />
      Early access <i /> See how iNGEN works{" "}
      <ArrowUpRight size={15} aria-hidden />
    </a>
  );
}
