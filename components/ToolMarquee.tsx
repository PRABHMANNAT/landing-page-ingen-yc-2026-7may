import {SHOW_UNVERIFIED} from "@/data/flags"
export const tools=["LinkedIn","GitHub","Glassdoor","Indeed","Wellfound","Lever","Greenhouse","Slack","Notion","Workday","Calendly","Coursera"]
export function Track({items=tools}:{items?:string[]}){
return <div className="track-mask" tabIndex={0} role="group" aria-label="Scroll list"><div className="track">
{[0,1].map(copy=><ul aria-hidden={!!copy} key={copy}>{items.map(item=><li key={item}>{item}</li>)}</ul>)}
</div></div>
}
export default function ToolMarquee({student}:{student:boolean}){return <section className="tools">
<h2>{student?"Every piece of proof, in one profile.":"Connect with the tools you already use"}</h2>
{student&&<p>Bring project links and work samples together. Check each job with the original employer before applying.</p>}
<p>Integrations coming soon</p>
<Track/>
{SHOW_UNVERIFIED&&<>{/* TODO(prabh): real data */}{/* Confirm shipped integrations before adding logos. */}</>}
</section>}
