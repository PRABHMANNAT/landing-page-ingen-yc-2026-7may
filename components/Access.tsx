"use client"
import {useState, type FormEvent} from "react"
import {FolderOpen} from "lucide-react"

export default function Access(){
 const [state,set]=useState<{busy?:boolean;error?:string;position?:number;duplicate?:boolean;ok?:boolean}>({})
 async function submit(e:FormEvent<HTMLFormElement>){
 e.preventDefault()
 const email=new FormData(e.currentTarget).get("email")
 set({busy:true})
 try{
 const res=await fetch("/api/waitlist",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email})})
 const data=await res.json()
 set(res.ok&&data.ok?data:{error:data.error||"Please try again."})
 }catch{set({error:"We couldn’t reach iNGEN. Check your connection and try again."})}
 }
 return <div className="wrap access split">
 <div className="file panel"><div className="label"><FolderOpen aria-hidden/> iNGEN / Early access</div>
 <strong>Access request</strong><div className="label">Status</div>
 {state.ok?<b className="stamp">ON THE LIST{state.position?" — #"+state.position:""}</b>:<span>Awaiting submission</span>}
 </div>
 <div><h1>Join early access</h1>
 <p>Leave your email for an invitation to iNGEN. We’ll only use it for access updates.</p>
 <form method="post" action="/api/waitlist" onSubmit={submit}>
 <label htmlFor="email">Email address</label>
 <div className="inline"><input type="email" id="email" autoComplete="email" name="email" required maxLength={254} aria-describedby="result" placeholder="you@company.com" />
 <button className="btn primary" disabled={state.busy}>{state.busy?"Sending…":"Join early access"}</button></div>
 <p id="result" role="status" className={state.error?"error":""}>{state.error||(state.duplicate?"This email is already on the list.":state.ok?"You’re on the list. We’ll email you when access opens.":"")}</p>
 </form><a href="/privacy">Privacy policy</a></div></div>
}
