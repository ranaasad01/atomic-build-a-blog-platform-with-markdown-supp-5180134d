import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/lib/author";

export const metadata: Metadata = {
  metadataBase: new URL("https://inkwell.dev"),
  title: {
    default: "Inkwell — Thoughts on web development, design, and the craft of building software.",
    template: "%s | Inkwell",
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://inkwell.dev",
    siteName: "Inkwell",
    title: "Inkwell",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    site: "@inkwelldev",
    creator: "@inkwelldev",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-ink-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
