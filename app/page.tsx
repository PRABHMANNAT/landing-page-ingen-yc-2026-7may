import {share} from "@/data/meta"
export const metadata={title:"iNGEN — Proof-first hiring",description:"Review real work behind resume claims and prepare interview questions with iNGEN.",openGraph:share("Proof-first hiring")}
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />

      <HowItWorks />
      <a href="/signup" className="btn-dark">Join early access</a>
      <FAQ />
      <Footer />
    </main>
  );
}
