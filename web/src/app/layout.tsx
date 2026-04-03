import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "OutSpark - Best Online Resume Service & LinkedIn Makeover Platform",
  description: "Get expert resume writing, AI resume enhancement, and LinkedIn profile makeovers to land your dream job.",
  keywords: "resume, LinkedIn, career, job, resume writing, ATS, LinkedIn optimization",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
