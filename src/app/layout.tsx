import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import IntroSplash from "@/components/IntroSplash";
import OfferBar from "@/components/OfferBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CurrencyProvider } from "@/context/CurrencyContext";
import { ThemeProvider } from "@/context/ThemeContext";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#eab308",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title:
    "MaggiEHost | High-Performance Minecraft & KVM VPS Hosting Worldwide",
  description:
    "High-performance Minecraft & KVM VPS hosting with ultra-low latency, AMD High-Performance CPUs, NVMe SSD, 1Gbps ports, and advanced DDoS protection. Budget VPS from ₹50/mo and Minecraft hosting from ₹60/mo.",
  authors: [{ name: "MaggiEHost" }],
  openGraph: {
    title: "MaggiEHost — High-Performance Minecraft & KVM VPS Hosting",
    description:
      "AMD Power Series Minecraft hosting (₹40/GB), Budget Core (₹30/GB), KVM Budget VPS (₹50/GB), and Premium VPS (₹70/GB). Built for gamers and developers worldwide.",
    type: "website",
    locale: "en_US",
    siteName: "MaggiEHost",
  },
  twitter: {
    card: "summary_large_image",
    title: "MaggiEHost — Minecraft & KVM VPS Hosting Worldwide",
    description:
      "Low-latency global Minecraft & KVM VPS servers with NVMe SSD and DDoS protection. Starting at ₹50/mo.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased bg-background text-text transition-colors duration-300">
        <ThemeProvider>
          <CurrencyProvider>
            <IntroSplash />
            <OfferBar />
            <Header />
            <div className="min-h-screen bg-background text-text overflow-x-hidden transition-colors duration-300">
              {children}
              <Footer />
            </div>
          </CurrencyProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
