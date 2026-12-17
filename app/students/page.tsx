import {pageMeta} from "@/data/meta"
import Actions from "@/components/Actions"
import {ArrowUpRight} from "lucide-react"
export const metadata=pageMeta("FORGE for students","Choose a role, plan a project, document your contribution and scout relevant jobs with FORGE.")
export default function Page(){return <main><section className="wrap secondary split">
<div><span className="label">iNGEN / FORGE for students</span><h1>Show what you can <em>build.</em></h1>
<p className="lead">Pick a role and turn your next project into work a hiring team can check.</p>
<Actions single/></div>
<article className="panel band student"><span className="label">Sample roadmap / Aristotle</span><h2>Frontend engineer</h2>
<dl className="ledger"><dt>Learn</dt><dd>Keyboard navigation</dd><dt>Build</dt><dd>A searchable campus directory</dd><dt>Test</dt><dd>Find a club without using a mouse</dd><dt>Share</dt><dd>Publish the demo and test notes</dd></dl>
<a className="more" href="/resources/roadmap">Build a learning roadmap <ArrowUpRight/></a></article></section>
<section className="section"><div className="wrap"><span className="label">FORGE / Workspace</span><h2>From practice to application</h2>
<div className="three problems">
<article><h3>Proof profile</h3><p>Link the finished project. Explain what you contributed, how you tested it and what changed.</p><a className="more" href="/resources/profile">Build your profile <ArrowUpRight/></a></article>
<article><h3>Job search</h3><p>Columbus suggests roles that match your work. Check location, eligibility and the original listing before applying.</p><a className="more" href="/resources/jobs">Scout matching jobs <ArrowUpRight/></a></article>
<article><h3>Collections</h3><p>Keep a job description, relevant projects and interview notes together for each application.</p><a className="more" href="/resources/collections">Organise applications <ArrowUpRight/></a></article>
</div></div></section></main>}
