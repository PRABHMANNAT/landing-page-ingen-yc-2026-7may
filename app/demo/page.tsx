import {pageMeta} from "@/data/meta"

export const metadata=pageMeta("Interactive demo","Try a sample iNGEN role brief and check the evidence behind a candidate’s work.")
export default function Page(){return <main><h1>Review a sample role</h1><video controls src="/walkthrough.mp4"/></main>}
