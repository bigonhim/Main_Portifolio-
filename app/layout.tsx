import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { person } from "@/content/site";
import "./globals.css";

const hanken = localFont({ src: "./fonts/hanken.woff2", weight: "400 700", variable: "--font-hanken", display: "swap" });
const urbanist = localFont({ src: "./fonts/urbanist.woff2", weight: "600 800", variable: "--font-urbanist", display: "swap" });

// Set NEXT_PUBLIC_SITE_URL to the real address once the site has one. Vercel fills in its own until then.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const address = process.env.NEXT_PUBLIC_SITE_URL ?? (host ? `https://${host}` : "http://localhost:3000");

const title = `${person.name}, software and cloud engineer`;

export const metadata: Metadata = {
  metadataBase: new URL(address),
  title,
  description:
    "Portfolio of Achim Biegon (bigoninc), a software and cloud engineer in Kenya who builds web apps, runs them on AWS and automates the repetitive parts with AI agents.",
  openGraph: {
    type: "website",
    url: "/",
    title,
    description: "Web apps, AWS and AI agents. A portfolio drawn by a pen plotter.",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#10302B" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${hanken.variable} ${urbanist.variable}`}>
      <body>{children}</body>
    </html>
  );
}
