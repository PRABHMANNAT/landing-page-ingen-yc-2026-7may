"use client"
import {usePathname,useRouter} from "next/navigation"
export function useAudience(){
 const path=usePathname(),router=useRouter()
 return {audience:path==="/students"?"student":"recruiter",setAudience:(a:string)=>router.push(a==="student"?"/students":"/")}
}
