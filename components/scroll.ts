export function mount(){
 const mark=document.querySelector<HTMLElement>("footer .wordmark")
 const reduce=matchMedia("(prefers-reduced-motion:reduce)")
 const workflow=document.querySelector<HTMLElement>("[data-workflow]")
 const media=matchMedia("(min-width: 901px) and (min-height: 700px) and (prefers-reduced-motion:no-preference)")
 const frames=workflow?.querySelectorAll<HTMLElement>(".frame")
 const steps=workflow?.querySelectorAll<HTMLElement>("li")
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
 return ()=>{cancelAnimationFrame(raf);window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);media.removeEventListener("change",schedule)}
}