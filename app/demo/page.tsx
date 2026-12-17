import {pageMeta} from "@/data/meta"
import Demo from "@/components/Demo"
import Actions from "@/components/Actions"
export const metadata=pageMeta("Interactive demo","Try three role examples, open candidate records and inspect the evidence behind sample claims.")
export default function Page(){return <main><section className="wrap secondary split"><div><span className="label">Interactive preview</span><h1>Check a <em>claim.</em></h1><p>Choose a role or enter your own to run the closest of three sample reviews. Open a citation to see what the source supports.</p><p>All examples are fictional. Your input stays in this browser.</p><Actions/></div><Demo/></section></main>}
