import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Shashankareddy Karamudi — AI & Software Engineer, Bengaluru",
  description:
    "Final-year B.Tech CSE student at CMR University Bengaluru (graduating May 2027, CGPA 8.9/10) building AI agents, LLM evaluation and backend systems. Projects: Talent Market Scout, Karbon, EvalForge, VoicePilot, Green Grid AI, ProjectFlow.",
  metadataBase: new URL("https://shashank-vk.github.io"),
  alternates: { canonical: "/" },
  keywords: ["AI engineer", "LangGraph", "LLM evaluation", "backend", "forward deployed engineer", "Bengaluru"],
  authors: [{ name: "Shashankareddy Karamudi", url: "https://github.com/Shashank-VK" }],
  twitter: { card: "summary", title: "Shashankareddy Karamudi — AI & Software Engineer", description: "AI agents, LLM evaluation and backend systems, with every project linked to its code." },
  openGraph: {
    title: "Shashankareddy Karamudi — AI & Software Engineer",
    description: "AI agents, LLM evaluation, backend and full-stack work, with every project linked to its code.",
    url: "https://shashank-vk.github.io/",
    images: ["/hero-portrait.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0a0b0d" };

// Runs before paint so there is no theme flash.
const themeScript = `try{var t=localStorage.getItem('theme')||'dark';document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Person", name: "Shashankareddy Karamudi", url: "https://shashank-vk.github.io/", email: "shashankvkaramudi51@gmail.com", address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" }, alumniOf: { "@type": "CollegeOrUniversity", name: "CMR University Bengaluru" }, sameAs: ["https://github.com/Shashank-VK", "https://www.linkedin.com/in/shashankareddy-karamudi"] }) }} />
      </head>
      <body suppressHydrationWarning>
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
