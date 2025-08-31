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
  title: "Algonots - Digital Innovation & Technology Solutions",
  description: "Transform your digital presence with Algonots. We specialize in cutting-edge web development, mobile applications, and innovative technology solutions that drive business growth.",
  keywords: ["web development", "mobile apps", "digital solutions", "technology", "innovation", "business growth"],
  authors: [{ name: "Algonots" }],
  creator: "Algonots",
  publisher: "Algonots",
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
