import { SHOW_UNVERIFIED } from "@/data/flags";
export const tools = [
  "LinkedIn",
  "GitHub",
  "Glassdoor",
  "Indeed",
  "Wellfound",
  "Lever",
  "Greenhouse",
  "Slack",
  "Notion",
  "Workday",
  "Calendly",
  "Coursera",
];
export function Track({ items = tools }: { items?: string[] }) {
  const branded = items === tools;
  return (
    <div
      className={"track-mask" + (branded ? " branded" : "")}
      tabIndex={0}
      role="group"
      aria-label="Scroll list"
    >
      <div className="track">
        {[0, 1].map((copy) => (
          <ul aria-hidden={!!copy} key={copy}>
            {items.map((item) => (
              <li key={item}>
                {branded && (
                  <img
                    width={34}
                    height={34}
                    alt=""
                    decoding="async"
                    fetchPriority="low"
                    src={
                      "/brands/" +
                      item.toLowerCase() +
                      (["Workday", "Lever", "Coursera"].includes(item)
                        ? ".png"
                        : ".svg")
                    }
                  />
                )}
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
export default function ToolMarquee({ student }: { student: boolean }) {
  return (
    <section className="tools tools-main">
      <h2>
        {student
          ? "Every piece of proof, in one profile."
          : "The tools your team uses."}
      </h2>
      {student && (
        <p>
          Bring project links and work samples together. Check each job with the
          original employer before applying.
        </p>
      )}
      <p className="soon">Integrations coming soon</p>
      <Track />
      {SHOW_UNVERIFIED && (
        <>
          {/* TODO(prabh): real data */}
          {/* Confirm shipped integrations before adding logos. */}
        </>
      )}
    </section>
  );
}
