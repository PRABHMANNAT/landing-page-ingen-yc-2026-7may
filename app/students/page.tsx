import {share} from "@/data/meta"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import Hero from "@/components/Hero"
import HowItWorks from "@/components/sections/HowItWorks"
export const metadata={openGraph:share("FORGE for students — iNGEN"),title:"FORGE for students — iNGEN",description:"Plan your learning, show your work and find relevant jobs with FORGE."}
export default function Students(){return <><Navbar/><main><Hero/><HowItWorks/></main><Footer/></>}
