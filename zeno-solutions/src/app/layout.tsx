import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zeno Solutions | AI Recruitment Automatisering voor Nederland",
  description:
    "Zeno Solutions helpt recruitmentbureaus, uitzendbureaus en zzp-recruiters om 30–50% sneller placements te maken door ATS, CV-screening en matching te automatiseren met AI.",
  keywords: [
    "recruitment automatisering",
    "AI recruitment bureau",
    "ATS met AI",
    "recruitment software op maat",
    "AI voor recruiters",
    "recruitment automatiseren Nederland",
  ],
  authors: [{ name: "Zeno Solutions" }],
  openGraph: {
    title: "Zeno Solutions | AI Recruitment Automatisering",
    description:
      "Automatiseer jouw ATS, CV-screening en matching met AI. 30–50% snellere placements zonder extra recruiters.",
    locale: "nl_NL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className={`${inter.variable} antialiased font-sans`}>
        <GoogleAnalytics measurementId={process.env.NEXT_PUBLIC_GA_ID || ""} />
        {children}
      </body>
    </html>
  );
}
