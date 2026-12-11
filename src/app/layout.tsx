import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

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
    "#1 Minecraft & VPS Hosting in India | Low Latency | NVMe SSD — MaggiEHost",
  description:
    "India's leading Minecraft & KVM VPS hosting with ultra-low latency, AMD High-Performance CPUs, NVMe SSD, 1Gbps ports, and DDoS protection. Budget VPS from ₹50/mo and Minecraft hosting from ₹60/mo. Pay with UPI, PhonePe, GPay, or Paytm.",
  authors: [{ name: "MaggiEHost" }],
  openGraph: {
    title: "#1 Minecraft & VPS Hosting in India — MaggiEHost",
    description:
      "AMD Power Series Minecraft hosting (₹40/GB), Budget Core (₹30/GB), KVM Budget VPS (₹50/GB), and Premium VPS (₹70/GB). Built for Indian gamers and developers.",
    type: "website",
    locale: "en_IN",
    siteName: "MaggiEHost",
  },
  twitter: {
    card: "summary_large_image",
    title: "MaggiEHost — #1 Minecraft & VPS Hosting in India",
    description:
      "Low-latency Indian Minecraft & KVM VPS servers with NVMe SSD and DDoS protection. Starting at ₹50/mo.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased bg-background text-text">
        <Header />
        <div className="min-h-screen bg-background text-text overflow-x-hidden">
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
