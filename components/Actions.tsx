import { ArrowUpRight } from "lucide-react";
export default function Actions({ single = false }: { single?: boolean }) {
  return (
    <div className="ctas">
      <a className="btn primary" href="/signup">
        Join early access <ArrowUpRight aria-hidden />
      </a>
      {!single && (
        <a className="btn" href="/book-demo">
          Book a demo
        </a>
      )}
    </div>
  );
}
