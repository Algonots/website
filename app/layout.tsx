import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import FooterSection from "@/components/shared/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Algonots",
  description: "Transform your digital presence with Algonots. We specialize in cutting-edge web development, mobile applications, and innovative technology solutions that drive business growth.",
  keywords: ["web development", "mobile apps", "digital solutions", "technology", "innovation", "business growth"],
  authors: [{ name: "Algonots" }],
  creator: "Algonots",
  publisher: "Algonots",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "android-chrome-192x192",
        url: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        rel: "android-chrome-512x512",
        url: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://algonots.com",
    siteName: "Algonots",
    title: "Algonots - Digital Innovation & Technology Solutions",
    description: "Transform your digital presence with Algonots. We specialize in cutting-edge web development, mobile applications, and innovative technology solutions that drive business growth.",
    images: [
      {
        url: "/android-chrome-512x512.png",
        width: 512,
        height: 512,
        alt: "Algonots - Digital Innovation & Technology Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Algonots - Digital Innovation & Technology Solutions",
    description: "Transform your digital presence with Algonots. We specialize in cutting-edge web development, mobile applications, and innovative technology solutions that drive business growth.",
    images: ["/android-chrome-512x512.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased `}
      >
        {children}
        <FooterSection/>
      </body>
    </html>
  );
}
