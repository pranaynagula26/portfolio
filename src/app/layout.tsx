import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: {
    default: "Pranay Reddy | Backend & AI Systems",
    template: "%s | Pranay Reddy",
  },
  description:
    "Software Engineer specializing in distributed backend systems, AI-powered conversational platforms, and cloud-native architecture.",
  applicationName: "Pranay Reddy Portfolio",
  keywords: [
    "Pranay Reddy",
    "Software Engineer",
    "Backend Engineer",
    "Distributed Systems",
    "Microservices",
    "Kafka",
    "Spring Boot",
    "AWS",
    "Conversational AI",
    "RAG",
    "LLM",
  ],
  authors: [{ name: "Pranay Reddy" }],
  creator: "Pranay Reddy",
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: "website",
    title: "Pranay Reddy | Backend & AI Systems",
    description:
      "Backend engineering, AI systems, distributed systems, and cloud architecture.",
  },
  twitter: {
    card: "summary",
    title: "Pranay Reddy | Backend & AI Systems",
    description:
      "Backend engineering, AI systems, distributed systems, and cloud architecture.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
