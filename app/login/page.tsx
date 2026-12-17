import {pageMeta} from "@/data/meta"
export const metadata={...pageMeta("Workspace access","Find your invitation or get help accessing iNGEN."),robots:{index:false}}
export default function Login(){return <main className="wrap section"><h1>Workspace access</h1><p>Open the workspace link in your invitation email. If you can’t find it, contact us from the email address you used to join.</p><a className="btn" href="mailto:contact@ingenworkspace.com">Email us</a></main>}
