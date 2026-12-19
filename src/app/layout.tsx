import CustomCursor from "@/components/CustomCursor";
import MotionProvider from "@/components/MotionProvider";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import type { Metadata } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SYSHUB365 — Software Development Company in Karachi, Pakistan",
    template: "%s | SYSHUB365",
  },
  description:
    "SYSHUB365 is a software development company in Karachi, Pakistan building high-performance web apps, AI solutions, mobile apps, and enterprise software.",
  keywords: [
    "SYSHUB365",
    "software development company Karachi",
    "web application development",
    "AI integration",
    "mobile app development",
    "ERP CRM solutions",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "SYSHUB365",
    title: "SYSHUB365 — Software Development Company in Karachi, Pakistan",
    description:
      "Scalable web applications, AI integrations, mobile apps, and enterprise digital platforms engineered for growth.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SYSHUB365 — Software Development Company in Karachi, Pakistan",
    description:
      "Scalable web applications, AI integrations, mobile apps, and enterprise digital platforms engineered for growth.",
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
    <html lang="en">
      <body id="site-top" className={`${dmSans.variable} ${plusJakartaSans.variable} font-sans`}>
        <CustomCursor />
        <MotionProvider />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
