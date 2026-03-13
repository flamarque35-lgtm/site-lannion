import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { siteUrl } from "@/lib/site";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"]
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"]
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Lannion, Bretagne",
  description: "Site premium en français pour découvrir Lannion, entre patrimoine, gastronomie et innovation.",
  keywords: [
    "Lannion",
    "Bretagne",
    "Côte de Granit Rose",
    "tourisme",
    "gastronomie",
    "innovation"
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${serif.variable} ${sans.variable}`}>
      <body className="bg-sand text-ink antialiased">
        <div className="relative min-h-screen overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#f7f1e8_0%,#f3ede3_45%,#eef3f0_100%)]" />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
