import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/ui/Preloader";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: "TrailingBot | AI-Powered Automated Forex & Metal Trading",
    template: "%s | TrailingBot"
  },
  description: "Automate your Forex and Metal trading with TrailingBot. 25+ verified strategies, AI-driven signals, and secure MT5 integration for 24/7 passive income.",
  keywords: ["Forex Trading Bot", "Gold Trading Bot", "XAUUSD Algo", "MT5 Automation", "AI Trading", "Passive Income", "Copy Trading", "Forex Signals", "Automated Trading", "Algo Trading"],
  authors: [{ name: "TrailingBot Team" }],
  creator: "TrailingBot",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://trailingbot.com",
    siteName: "TrailingBot",
    title: "TrailingBot | AI-Powered Automated Forex & Metal Trading",
    description: "Automate your Forex and Metal trading with TrailingBot. 25+ verified strategies, AI-driven signals, and secure MT5 integration.",
    images: [
      {
        url: "/icon.png",
        width: 1200,
        height: 630,
        alt: "TrailingBot Logo"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "TrailingBot | AI-Powered Automated Forex & Metal Trading",
    description: "Automate your Forex and Metal trading with TrailingBot. 25+ verified strategies, AI-driven signals, and secure MT5 integration.",
    images: ["/icon.png"],
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} antialiased bg-background text-foreground overflow-x-hidden`}>
        <Preloader />
        {children}
      </body>
    </html>
  );
}
