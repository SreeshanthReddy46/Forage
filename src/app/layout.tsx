import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/ui/SmoothScrollProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Forage",
  description: "Foraging digital and physical masterpieces, tracking live work-in-progress logs, and engineering premium visual experiences that feel like heaven.",
  keywords: ["premium portfolio", "awwwards design", "next.js portfolio", "interactive web agency", "SaaS developers", "visual design masterworks"],
  icons: {
    icon: "https://chatgpt.com/backend-api/estuary/public_content/enc/eyJpZCI6Im1fNmExNDcyNjU2NjZjODE5MThkZDFjNzBhOTg5MTQ0Mzc6c2VkaW1lbnQ6Ly9jMmVkNjhiNTU3YTE1MGMjZmlsZV8wMDAwMDAwMDJjYTg3MjA3OGY3OWMyNTE5OTcxNmY3NSN1bmZ1cmwiLCJ0cyI6IjIwNTk4IiwicCI6InB5aSIsImNpZCI6IjEiLCJzaWciOiIyNWU5MDIyNjFjNTE4MzQ2OTEwN2IxZDI0NmVmY2UyNGMxOTkwNDZhMWExNzliZmMxNzk2YzBhMDBhODNmMmNkIiwidiI6IjAiLCJnaXptb19pZCI6bnVsbCwiY3MiOm51bGwsImNkbiI6bnVsbCwiZm4iOm51bGwsImNkIjpudWxsLCJjcCI6bnVsbCwibWEiOm51bGx9",
    shortcut: "https://chatgpt.com/backend-api/estuary/public_content/enc/eyJpZCI6Im1fNmExNDcyNjU2NjZjODE5MThkZDFjNzBhOTg5MTQ0Mzc6c2VkaW1lbnQ6Ly9jMmVkNjhiNTU3YTE1MGMjZmlsZV8wMDAwMDAwMDJjYTg3MjA3OGY3OWMyNTE5OTcxNmY3NSN1bmZ1cmwiLCJ0cyI6IjIwNTk4IiwicCI6InB5aSIsImNpZCI6IjEiLCJzaWciOiIyNWU5MDIyNjFjNTE4MzQ2OTEwN2IxZDI0NmVmY2UyNGMxOTkwNDZhMWExNzliZmMxNzk2YzBhMDBhODNmMmNkIiwidiI6IjAiLCJnaXptb19pZCI6bnVsbCwiY3MiOm51bGwsImNkbiI6bnVsbCwiZm4iOm51bGwsImNkIjpudWxsLCJjcCI6bnVsbCwibWEiOm51bGx9",
    apple: "https://chatgpt.com/backend-api/estuary/public_content/enc/eyJpZCI6Im1fNmExNDcyNjU2NjZjODE5MThkZDFjNzBhOTg5MTQ0Mzc6c2VkaW1lbnQ6Ly9jMmVkNjhiNTU3YTE1MGMjZmlsZV8wMDAwMDAwMDJjYTg3MjA3OGY3OWMyNTE5OTcxNmY3NSN1bmZ1cmwiLCJ0cyI6IjIwNTk4IiwicCI6InB5aSIsImNpZCI6IjEiLCJzaWciOiIyNWU5MDIyNjFjNTE4MzQ2OTEwN2IxZDI0NmVmY2UyNGMxOTkwNDZhMWExNzliZmMxNzk2YzBhMDBhODNmMmNkIiwidiI6IjAiLCJnaXptb19pZCI6bnVsbCwiY3MiOm51bGwsImNkbiI6bnVsbCwiZm4iOm51bGwsImNkIjpudWxsLCJjcCI6bnVsbCwibWEiOm51bGx9",
  },
  openGraph: {
    title: "Forage",
    description: "Foraging digital and physical masterpieces, tracking live work-in-progress logs, and engineering premium visual experiences.",
    url: "https://forage.co",
    siteName: "Forage",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#020205] text-slate-100 selection:bg-primary/30 selection:text-white">
        {/* Grain overlay for Awwwards texture */}
        <div className="fixed inset-0 w-full h-full bg-[radial-gradient(transparent_50%,rgba(2,2,5,0.85)_100%)] pointer-events-none z-30" />
        
        {/* Global Smooth Scrolling wrapper */}
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
