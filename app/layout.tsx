import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/content/site";
import "./globals.css";

// Self-hosted so builds never depend on reaching Google Fonts.
const interTight = localFont({
  src: "./fonts/InterTight-latin-var.woff2",
  weight: "400 900",
  variable: "--font-inter-tight",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/JetBrainsMono-latin-var.woff2",
  weight: "400 700",
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Algonots · AI-native product studio",
    template: "%s · Algonots",
  },
  description: site.description,
  // The existing Algonots icons in /public.
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    siteName: "Algonots",
    locale: "en_IN",
    images: [{ url: "/android-chrome-512x512.png", width: 512, height: 512, alt: "Algonots" }],
  },
  twitter: { card: "summary", images: ["/android-chrome-512x512.png"] },
};

export const viewport: Viewport = {
  themeColor: "#CAC2B9",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${interTight.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
