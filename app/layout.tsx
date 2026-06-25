import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/shared/Preloader";

export const metadata: Metadata = {
  title: {
    default: "Stratovia Consulting | Strategy. Transformation. Lasting Impact.",
    template: "%s | Stratovia Consulting",
  },
  description:
    "Stratovia Consulting is a global management and technology consulting firm helping organizations solve complex business challenges, accelerate digital transformation, and unlock sustainable growth.",
  keywords: ["management consulting", "strategy consulting", "digital transformation", "AI consulting", "operations excellence"],
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Stratovia Consulting",
    title: "Stratovia Consulting | Strategy. Transformation. Lasting Impact.",
    description: "A global management and technology consulting firm helping organizations navigate complexity and create lasting value.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Preloader />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}