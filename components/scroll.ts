export function mount(){
 const mark=document.querySelector<HTMLElement>("footer .wordmark")
 const reduce=matchMedia("(prefers-reduced-motion:reduce)")
 const workflow=document.querySelector<HTMLElement>("[data-workflow]")
 const media=matchMedia("(min-width: 901px) and (min-height: 700px) and (prefers-reduced-motion:no-preference)")
 const frames=workflow?.querySelectorAll<HTMLElement>(".frame")
 const steps=workflow?.querySelectorAll<HTMLElement>("li")
 const observer=new IntersectionObserver(entries=>{
 let delay=0
 for(const entry of entries){
 if(entry.intersectionRatio<.15)continue
 observer.unobserve(entry.target)
 if(!reduce.matches&&!entry.target.closest(".pinned"))entry.target.animate([{opacity:0,transform:"translateY(16px)"},{opacity:1,transform:"none"}],{duration:640,delay:delay++*60,easing:"cubic-bezier(.22,1,.36,1)",fill:"backwards"})
 }
 },{threshold:.15})
 document.querySelectorAll(".tools h2,.tour article,.waitlist .order-1,.question,.features article,.workflow:not(.pinned) .frame").forEach(el=>observer.observe(el))
 let raf=0
 function update(){
 raf=0
 if(mark){
 const distance=mark.parentElement!.getBoundingClientRect().top
 const offset=reduce.matches?0:24*Math.min(1,Math.max(0,distance/innerHeight))
 mark.style.transform="translate3d(0,"+offset+"px,0)"
 }
 if(!workflow||!steps||!frames)return
 workflow.classList.toggle("pinned",media.matches)
 if(!media.matches)return
 const progress=Math.max(0,Math.min(1,-workflow.getBoundingClientRect().top/(workflow.offsetHeight-innerHeight)))
 workflow.style.setProperty("--progress",String(progress))
 frames.forEach((frame,i)=>{
 const weight=Math.max(0,Math.min(1,1.8-3*Math.abs(i-progress*3)))
 frame.style.setProperty("--weight",String(weight))
 steps[i].classList.toggle("current",i===Math.round(progress*3))
 })
 }
 function schedule(){if(!raf)raf=requestAnimationFrame(update)}
 update()
 window.addEventListener("scroll",schedule,{passive:true})
 window.addEventListener("resize",schedule)
 media.addEventListener("change",schedule)
 return ()=>{observer.disconnect();cancelAnimationFrame(raf);window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);media.removeEventListener("change",schedule)}
}