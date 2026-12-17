import {pageMeta} from "@/data/meta"
import Actions from "@/components/Actions"
import Workflow from "@/components/Workflow"
import {ArrowUpRight} from "lucide-react"
import {SHOW_UNVERIFIED} from "@/data/flags"
export const metadata=pageMeta("Recruiting product","Follow a role through brief writing, search, evidence review and interview planning with Aristotle and Sherlock.")
export default function Page(){return <main><section className="wrap secondary"><span className="label">Product / Recruiters</span><h1>From brief to <em>interview.</em></h1>
<p className="lead">Give your team a shared record of each requirement, the evidence behind it and the questions still open.</p>
<Actions/><a className="more" href="/demo">Try the live preview <ArrowUpRight/></a></section><Workflow/>
<section className="section"><div className="wrap split"><h2>Working with your tools</h2><div>
<p>Bring a role description and the work samples a candidate agrees to share. The demo uses sample data.</p>
<p>Coming soon — Workday, Glassdoor, Indeed, Coursera, Notion, Calendly and LinkedIn.</p>
{SHOW_UNVERIFIED&&<>{/* TODO(prabh): real data */}{/* Shipped integrations */}</>}
</div></div></section></main>}
