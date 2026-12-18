import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { reading } from "@/data/reading";
import "./reading.css";

export function Related({
  student = false,
  pricing = false,
}: {
  student?: boolean;
  pricing?: boolean;
}) {
  return (
    <section className="related-reading">
      <h2>
        {pricing
          ? "Before you choose a plan"
          : student
            ? "Your first job application"
            : "Inside the hiring process"}
      </h2>
      <p>
        {pricing
          ? "Work out seat costs and try a role with your team."
          : student
            ? "Choose a project, decide what to share and practise explaining your work."
            : "Field guides for finding candidates and checking the work behind a résumé."}
      </p>
      <div>
        {Object.entries(reading)
          .filter(
            ([, guide]) =>
              Boolean(guide.pricing) === pricing &&
              Boolean(guide.student) === student,
          )
          .map(([slug, guide]) => (
            <a href={"/resources/" + slug} key={slug}>
              <span className="reading-cover">
                <img
                  loading="lazy"
                  alt=""
                  src={"/editorial/" + guide.cover + ".webp"}
                  width="440"
                  height="260"
                />
              </span>
              <div>
                <small>
                  {pricing
                    ? "Buying guide"
                    : student
                      ? "FORGE"
                      : "Hiring guide"}
                </small>
                <ArrowUpRight size={19} aria-hidden />
              </div>
              <h3>{guide.title}</h3>
            </a>
          ))}
      </div>
    </section>
  );
}
export function ReadingPage({ slug }: { slug: string }) {
  const guide = reading[slug];
  return (
    <main>
      <article className="reading-page">
        <a href="/resources">
          <ArrowLeft size={18} />
          Back to resources
        </a>
        <h1>{guide.title}</h1>
        <p>{guide.description}</p>
        <img
          alt=""
          src={"/editorial/" + guide.cover + ".webp"}
          width="960"
          height="430"
        />
        {slug === "compare-sourcing-tools" && (
          <p>
            We included iNGEN alongside tools from{" "}
            <a
              className="underline"
              href="https://wrangle.ai/blogs/best-ai-sourcing-tools-2026"
            >
              Wrangle’s sourcing overview
            </a>
            . Use the questions below during a demo and check the current terms
            with each provider.
          </p>
        )}
        {guide.sections.map(([title, body], i) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
            {i === 0 && (
              <table>
                <caption>Quick comparison</caption>
                <thead>
                  <tr>
                    {guide.headings.map((h) => (
                      <th key={h} scope="col">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {guide.rows.map(([label, ...cells]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      {cells.map((cell) => (
                        <td key={cell}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        ))}
        <a href={guide.student ? "/students" : "/features"}>
          {guide.student ? "Explore FORGE" : "Explore iNGEN"}{" "}
          <ArrowUpRight size={17} />
        </a>
      </article>
    </main>
  );
}
