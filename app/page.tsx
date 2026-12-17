import {pageMeta} from "@/data/meta"
import Demo from "@/components/Demo"
import Actions from "@/components/Actions"
import Compare from "@/components/Compare"
import Workflow from "@/components/Workflow"
import Plans from "@/components/Plans"
import FAQ from "@/components/FAQ"
import {SHOW_UNVERIFIED} from "@/data/flags"
import {ArrowUpRight} from "lucide-react"
export const metadata=pageMeta("","Trace resume claims to real work samples, review the evidence and prepare interviews with iNGEN.")
export default function Page(){return <main><section className="hero wrap grid12" data-enter>
 <div className="intro"><span className="label access-label"><span/> Early access</span>
 <h1><span className="mask"><span><em>Proof<svg viewBox="0 0 240 20" preserveAspectRatio="none" aria-hidden><path d="M4 16 Q74 -2 233 10 Q118 3 44 17" pathLength="1"/></svg></em>-first</span></span>{" "}<span className="mask"><span>hiring.</span></span></h1>
 <p>See the work behind each resume claim and walk into interviews knowing what to ask.</p>
 <Actions/></div><Demo/>
 </section>
 <section className="section"><div className="wrap"><span className="label">§01 — The problem</span>
 <h2>Resumes are claims.<br/>Hiring needs <em>evidence.</em></h2>
 <div className="three problems">
 <article><span className="tag">01 / Keywords</span><h3>A list of skills</h3><p>“React, SQL, Python” tells you which keywords made the cut. What did the candidate build?</p></article>
 <article><span className="tag">02 / Applications</span><h3>A polished answer</h3><p>AI can write a convincing project summary. The original change shows who wrote the code.</p></article>
 <article><span className="tag">03 / Interviews</span><h3>Time spent on basics</h3><p>Every minute spent checking a job title is a minute lost to a discussion about the work.</p></article>
 </div></div></section>
 <section className="section"><div className="wrap"><span className="label">§02 — Side by side</span><h2>Resume vs <em>proof</em></h2><p>Compare the same candidate’s claims with the records behind them.</p><Compare/></div></section>
 <Workflow/>
 <section className="section"><div className="wrap"><span className="label">§04 — Meet the agents</span><h2>Who does what?</h2>
 <div className="pair">
 <article className="panel"><span className="label">01 / Role planning</span><h3>Aristotle</h3><p>Aristotle turns your hiring notes into a brief and never sets requirements without your review.</p><a href="/resources/aristotle">Read the role guide <ArrowUpRight/></a></article>
 <article className="panel"><span className="label">02 / Evidence review</span><h3>Sherlock</h3><p>Sherlock checks claims against work samples and never makes the hiring decision.</p><a href="/resources/sherlock">Read the proof guide <ArrowUpRight/></a></article></div>
 </div></section>
 <section className="section"><div className="wrap split"><div><span className="label">§05 — Review criteria</span><h2>How we score proof</h2><a className="more" href="/trust">Read our data practices <ArrowUpRight/></a></div>
 <dl className="ledger"><dt>Sources</dt><dd>With permission, we review public GitHub changes, portfolio links and work history the candidate shares.</dd>
 <dt>Criteria</dt><dd>We check relevance to the role, the candidate’s contribution and what the work demonstrates.</dd>
 <dt>Excluded</dt><dd>Age, gender, photos and college brand have no place in the score.</dd>
 <dt>Corrections</dt><dd>Ask the recruiter or <a href="/trust#requests">contact iNGEN</a> to see, dispute or remove your report.</dd>
 <dt>Retention</dt><dd>We keep account data while active and for a limited period afterwards for legal, tax or operational needs.</dd></dl></div></section>
 {SHOW_UNVERIFIED&&<>{/* TODO(prabh): real data */}{/* Early partners and pilot names require written permission. */}</>}
 <section className="section band"><div className="wrap split"><div><span className="label">§06 — For students</span><h2>FORGE</h2></div><div><h3>Show your next employer what you built.</h3><p>Plan a project, document your contribution and match your work to a job.</p><a className="more" href="/students">Explore FORGE <ArrowUpRight/></a></div></div></section>
 <section className="section"><div className="wrap"><span className="label">§07 — Recruiter pricing</span><h2>Plans for hiring teams</h2><Plans/><a className="more" href="/pricing">Compare all plans <ArrowUpRight/></a></div></section>
 <FAQ/>
 <section className="section closing"><div className="wrap"><h2>Start with the <em>work.</em></h2><Actions single/></div></section></main>}
