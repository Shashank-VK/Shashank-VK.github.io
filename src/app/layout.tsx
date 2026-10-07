import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Shashankareddy Karamudi — Software Engineer, Bengaluru",
  description:
    "Software engineer building identity infrastructure and applied-AI products. Projects: ApertureID (SCIM 2.0 gateway), True State, EV GridSense, solar defect segmentation.",
  openGraph: {
    title: "Shashankareddy Karamudi — Software Engineer",
    description: "Identity infrastructure, applied AI and full-stack work, with every project linked to its code.",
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
      </head>
      <body suppressHydrationWarning>
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
