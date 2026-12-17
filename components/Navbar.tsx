"use client"
import {useRef,useState,useEffect} from "react"
import {usePathname} from "next/navigation"
import {Menu,X} from "lucide-react"
import Logo from "./Logo"

const links = [["Product","/features"],["Pricing","/pricing"],["Students","/students"],["Docs","/resources"]]
export default function Navbar(){
 const path=usePathname()
 const sheet=useRef<HTMLDialogElement>(null)
 const [open,setOpen]=useState(false)
 useEffect(()=>{
  const wide=matchMedia("(min-width: 901px)")
  const close=()=>sheet.current?.close()
  wide.addEventListener("change",close)
  return ()=>wide.removeEventListener("change",close)
 },[])
 const items=links.map(([name,url])=><a key={url} href={url} aria-current={path===url?"page":undefined}>{name}</a>)
 return <header className="mast">
 <div className="wrap bar">
 <a href="/" className="logo" aria-label="iNGEN home"><Logo/></a>
 <nav aria-label="Main">{items}</nav>
 <div className="actions">
 <a className="book" href="/book-demo">Book a demo</a>
 <a className="btn primary" href="/signup">Join early access</a>
 <button className="menu" aria-label="Open menu" aria-controls="mobile" aria-expanded={open} onClick={()=>{sheet.current?.showModal();setOpen(true)}}><Menu/></button>
 </div></div>
 <dialog id="mobile" ref={sheet} aria-label="Site menu" onClose={()=>setOpen(false)}
 onKeyDown={e=>{
 if(e.key!=="Tab")return
 const el=e.currentTarget.querySelectorAll<HTMLElement>("button,a")
 const first=el[0],last=el[el.length-1]
 if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
 else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
 }}>
 <button aria-label="Close menu" onClick={()=>sheet.current?.close()}><X/></button>
 <nav aria-label="Mobile" onClick={()=>sheet.current?.close()}>{items}<a href="/book-demo">Book a demo</a><a href="/signup">Join early access</a></nav>
 </dialog>
 <noscript><nav className="fallback">{items}<a href="/book-demo">Book a demo</a></nav></noscript>
 </header>
}
