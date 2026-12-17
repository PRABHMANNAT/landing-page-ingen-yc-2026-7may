import {pageMeta} from "@/data/meta"
import Plans from "@/components/Plans"
export const metadata=pageMeta("Recruiter pricing","Compare Explorer, Starter, Growth and Business pricing for hiring teams by month or year.")
export default function Page(){return <main><section className="wrap secondary">
<span className="label">Recruiters / Early access</span>
<h1>Recruiter pricing</h1><p className="lead">Choose a plan by the number of roles you manage. Joining the waitlist is free.</p>
<Plans full/>
<div className="business"><h2>Business</h2><p>Talk to us about security reviews and SSO.</p><a className="btn" href="mailto:contact@ingenworkspace.com?subject=iNGEN%20Business">Contact sales</a></div>
<p>Looking for the student workspace? <a href="/students">Explore FORGE</a></p>
</section></main>}
