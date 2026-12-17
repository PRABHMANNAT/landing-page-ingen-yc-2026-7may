import "./globals.css"
import "@/components/navigation.css"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
export const metadata={metadataBase:new URL("https://www.ingenworkspace.com"),title:"iNGEN — Proof-first hiring",other:{"page-type":"software","site-kind":"software"}}
export default function RootLayout({ children }: {children:React.ReactNode}){
return <html lang="en" data-type="software"><body><a className="skip" href="#content">Skip to content</a><Navbar/><div id="content" tabIndex={-1}>{children}</div><Footer/></body></html>
}
