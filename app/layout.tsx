import ScrollEffects from "@/components/ScrollEffects";
import PrivacyChoices from "@/components/PrivacyChoices";
import localFont from "next/font/local";
import "./globals.css";
import "./site.css";
import "./pages.css";
import "@/components/navigation.css";
import "./glass.css";
import "./motion.css";
import "./editorial.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
const hanken = localFont({
  src: "../node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--hanken",
});
const jet = localFont({
  src: "../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2",
  variable: "--jet",
});
const news = localFont({
  src: "../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-italic.woff2",
  weight: "200 800",
  style: "italic",
  preload: false,
  variable: "--news",
});
export const metadata = {
  metadataBase: new URL("https://www.ingenworkspace.com"),
  title: "iNGEN — Proof-first hiring",
  other: { "page-type": "software", "site-kind": "software" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      className={[hanken.variable, jet.variable, news.variable].join(" ")}
      lang="en"
      data-type="software"
    >
      <body>
        <PrivacyChoices>
          <a className="skip" href="#content">
            Skip to content
          </a>
          <Navbar />
          <div id="content" tabIndex={-1}>
            {children}
          </div>
          <Footer />
          <ScrollEffects />
        </PrivacyChoices>
      </body>
    </html>
  );
}
