import { reading } from "@/data/reading";
import { ReadingPage } from "@/components/Reading";
import FAQ from "@/components/FAQ";
import { SherlockShowcase } from "@/components/features/HiringShowcase";
import EditorialCover from "@/components/EditorialCover";
import { share } from "@/data/meta";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect, notFound, permanentRedirect } from "next/navigation";
import ArticlePage from "@/components/ArticlePage";
import { merged, resources } from "@/data/resources";
import ResourceGuide from "@/components/ResourceGuide";

import WorkflowVisual from "@/components/WorkflowVisual";
import { platformGuides } from "@/data/platformGuides";
import { studentDocumentation } from "@/data/studentDocumentation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(resources).map((slug) => ({ slug }));
}

function getResource(slug: string) {
  if (!Object.hasOwn(resources, slug)) {
    if (slug.includes(".")) notFound();
    redirect("/signup");
  }
  return resources[slug];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!Object.hasOwn(resources, slug)) return { robots: { index: false } };
  const resource = resources[slug];
  return {
    openGraph: share(resource.title),
    title: `${resource.title} — iNGEN`,
    description: resource.description,
  };
}

export default async function ResourcePage({ params }: Props) {
  const { slug } = await params;
  if (merged.includes(slug))
    permanentRedirect(slug === "about" ? "/about" : "/resources#" + slug);
  if (Object.hasOwn(reading, slug)) return <ReadingPage slug={slug} />;
  if (slug === "docs") return <ResourceGuide />;
  const { title, description, guidance, next } = getResource(slug);
  const guide = platformGuides[slug];
  const documentation = studentDocumentation[slug];

  return (
    <>
      <div>{slug === "ai-audit" && <EditorialCover photo="audit" />}</div>
      <ArticlePage category="Resources" title={title} description={description}>
        {slug === "ai-audit" && (
          <>
            <section>
              <h2>What to record in an AI review</h2>
              <p>
                Record the recommendation, the source material available to the
                reviewer, the rule or job requirement used to assess it, and the
                eventual human decision. Keep a short note explaining any
                disagreement with the recommendation.
              </p>
            </section>
            <section>
              <h2>Check outcomes across candidates</h2>
              <p>
                Use the same criteria for candidates applying for the same role.
                Look for cases where missing public evidence, inaccessible work
                samples, or irrelevant information changed a recommendation.
                Return to the original evidence before drawing conclusions.
              </p>
            </section>
            <section>
              <h2>Escalate inaccurate or sensitive results</h2>
              <p>
                Set the recommendation aside until a reviewer can verify it.
                Share a brief, de-identified example with the team through the{" "}
                <Link href="/trust">Trust Center</Link>. Keep private candidate
                materials within the authorised workspace.
              </p>
            </section>
          </>
        )}
        {documentation && (
          <nav
            aria-label="On this page"
            className="rounded-xl border border-forge-line bg-brand-bg p-5"
          >
            <p className="label-mono mb-2 text-brand-muted">On this page</p>
            <ol className="list-decimal space-y-1 pl-5 text-sm">
              {documentation.chapters.map(([heading], index) => (
                <li key={heading}>
                  <a href={`#guide-${index + 1}`}>{heading}</a>
                </li>
              ))}
              <li>
                <a href="#practice">Interactive checklist</a>
              </li>
            </ol>
          </nav>
        )}
        {documentation?.chapters.map(([heading, copy], index) => (
          <section
            key={heading}
            id={`guide-${index + 1}`}
            className="scroll-mt-32"
          >
            <h2>{heading}</h2>
            <p>{copy}</p>
          </section>
        ))}
        <section>
          <h2>Put it into practice</h2>
          <p>{guidance}</p>
        </section>
        {documentation ? (
          <div id="practice" className="scroll-mt-32">
            <WorkflowVisual
              title="Try the workflow"
              steps={documentation.labels}
              details={documentation.notes}
            />
          </div>
        ) : (
          guide && <WorkflowVisual title={title} steps={guide.steps} />
        )}
        {guide && (
          <>
            <section>
              <h2>Worked example</h2>
              <p>{guide.example}</p>
            </section>
            <section>
              <h2>Before you move on</h2>
              <p>{guide.review}</p>
            </section>
          </>
        )}
        <section>
          <h2>Continue exploring</h2>
          <p>
            <Link href={next.href}>{next.label}</Link>
          </p>
          <p className="mt-4">
            For questions about availability or your workspace,{" "}
            <Link href="/resources/help">contact the iNGEN team</Link>.
          </p>
        </section>
      </ArticlePage>
      {slug === "sherlock" && (
        <>
          <SherlockShowcase guide />
          <FAQ view="sherlock" />
        </>
      )}
    </>
  );
}
