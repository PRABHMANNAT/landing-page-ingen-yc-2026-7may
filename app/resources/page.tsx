import {reading} from "@/data/reading";
import { pageMeta } from "@/data/meta";
import { resources, merged } from "@/data/resources";
import { studentDocumentation } from "@/data/studentDocumentation";
export const metadata = pageMeta(
  "Docs and resources",
  "Find guides for hiring teams and students, including sample profiles, scoring and interview preparation.",
);
export default function Page() {
  return (
    <main>
      <div className="wrap directory">
        <span className="label">iNGEN / Docs</span>
        <h1>Field guides</h1>
        <a className="btn" href="/resources/docs">
          Read the getting started guide
        </a>
        {["Hiring", "Students", "Help and enquiries"].map((name, i) => (
          <section key={name}>
            <h2>{name}</h2>
            {Object.entries(resources)
              .filter(
                ([key]) =>
                  !["about", "docs"].includes(key) &&
                  (studentDocumentation[key] || reading[key]?.student
                    ? 1
                    : ["partners", "help", "media", "press", "status"].includes(
                          key,
                        )
                      ? 2
                      : 0) === i,
              )
              .map(([key, r]) =>
                merged.includes(key) ? (
                  <div key={key} id={key}>
                    <h3>{r.title}</h3>
                    <p>{r.guidance}</p>
                    {r.next.href.startsWith("mailto:") && (
                      <a href={r.next.href}>{r.next.label}</a>
                    )}
                  </div>
                ) : (
                  <a key={key} id={key} href={"/resources/" + key}>
                    {r.title} <span aria-hidden>↗</span>
                  </a>
                ),
              )}
          </section>
        ))}
      </div>
    </main>
  );
}
