"use client"
import {useState} from "react"
import {Plus} from "lucide-react"
const questions=[
["Who is iNGEN for?","Founders and hiring teams can review work against a role. Students can use FORGE to build and share a project portfolio."],
["What does a verified claim mean?","The cited work supports that specific claim. A merged change can show who wrote code without showing who led the project."],
["What if someone’s work is private?","Ask for a redacted sample or a walkthrough. Missing public evidence is a question to discuss, never a reason to reject someone."],
["Who makes the hiring decision?","Your team does. Aristotle drafts a brief and Sherlock organises evidence. A reviewer checks the sources before deciding."],
["Can I correct a report?","Yes. Email contact@ingenworkspace.com with the role and the item you want to review. Leave private files out of the message."],
["How do I get early access?","Join the waitlist with your email. We’ll contact you about access. Joining is free and requires no payment details."]
]
export default function FAQ(){
 const [active,set]=useState<number|null>(null)
 return <section className="section"><div className="wrap split">
 <div><span className="label">§08 — FAQ</span><h2>Common questions</h2></div>
 <div className="questions">{questions.map(([q,a],i)=>{
 const open=active===i
 return <div className="question" key={q}>
 <h3><button id={"q"+i} aria-expanded={open} aria-controls={"a"+i} onClick={()=>set(open?null:i)}>{q}<Plus aria-hidden/></button></h3>
 <div id={"a"+i} role="region" aria-labelledby={"q"+i} className="answer"><div><p>{a}</p></div></div>
 </div>})}</div>
 </div></section>
}

