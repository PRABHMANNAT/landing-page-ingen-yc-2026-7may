"use client"
import {useState} from "react"
const plans=[
 ["Explorer",0,0,["One active role","25 candidate searches a month","Aristotle role drafts","Manual proof review"]],
 ["Starter",49,41,["Five active roles per seat","1,000 searches per seat each month","Sherlock evidence review","Email outreach"]],
 ["Growth",99,84,["Unlimited roles and searches","Detailed proof review","Shared team workspace","Outreach with reply detection"]]
] as const
export default function Plans({full=false}:{full?:boolean}){
 const [yearly,set]=useState(false)
 return <div className="plans">
 {full&&<div className="switch" role="group" aria-label="Billing period" data-year={yearly}>
 {["Monthly","Yearly"].map((cycle,i)=><button key={cycle} aria-pressed={yearly===!!i} onClick={()=>set(!!i)}>{cycle}</button>)}</div>}
 <div className="three" aria-live="polite">{plans.map(([name,month,year,features])=>{
 const price=yearly?year:month
 return <article className={"panel plan "+(name==="Growth"?"popular":"")} key={name}>
 <h3>{name}{name==="Growth"&&<span className="tag">Popular</span>}</h3>
 <div className="amount"><strong>${price}</strong>{price?"per seat / month":"Free"}</div>
 {price>0&&full&&<p>{yearly?"Billed annually at $"+price*12+" per seat":"Billed monthly"}</p>}
 <ul>{features.slice(0,full?4:2).map(text=><li key={text}>{text}</li>)}</ul>
 {full&&<a className="btn" href="/signup">Join early access</a>}</article>
 })}</div></div>
}
