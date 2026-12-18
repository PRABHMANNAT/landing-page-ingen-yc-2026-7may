import type { LucideIcon } from "lucide-react";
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
export function Track({
  items = tools,
  icons,
}: {
  items?: string[];
  icons?: LucideIcon[];
}) {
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
            {items.map((item, index) => {
              const Icon = icons?.[index];
              return (
                <li key={item}>
                  {Icon && <Icon aria-hidden size={22} strokeWidth={1.7} />}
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
              );
            })}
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
          : "See the work behind the application."}
      </h2>
      <p>
        {student
          ? "Keep the project link, a short description and your contribution together. That way a reviewer knows what to open and where to look."
          : "Bring resumes, repositories and project write-ups into the same conversation. Give your team the context to review each candidate’s work and prepare a more useful interview."}
      </p>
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
