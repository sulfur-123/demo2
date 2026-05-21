import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { profile, summary } from "@/data/resume";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.title}`,
  description: summary.slice(0, 160),
  openGraph: {
    title: `${profile.name} | Portfolio`,
    description: summary.slice(0, 160),
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-[#0a0f1a] text-slate-200 antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
