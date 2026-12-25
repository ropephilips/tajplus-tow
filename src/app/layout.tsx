import type { Metadata, Viewport } from "next";
import PWAProvider from "@/components/providers/serwist-provider";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Tajplus Towing & Storage | Professional Towing Services",
    template: "%s | Tajplus Towing",
  },
  description: 
     "Reliable and professional towing services across Greater Toronto Area(GTA), Ontario, Canada. Contact Tajplus for towing assistance and request an instant towing quote.",
     applicationName: "Tajplus Towing",
     keywords: [
      "Tajplus",
      "towing services",
      "roadside assistance",
      "Canada towing",
      "Toronto towing",
      "Mississauga towing",
      "Brampton towing",
      "Markham towing",
      "Vaughan towing",
      "Richmond hill towing",
      "Surrounding areas within Ontario"
     ],
     appleWebApp: {
      capable: true,
      statusBarStyle: "default",
      title: "Tajplus",
     },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111111",
};

export default function RootLayout({
  children,
}: Readonly < {
  children: React.ReactNode;
}>){
  return (
    <html lang="en-CA">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <PWAProvider>{children}</PWAProvider>
      </body>
    </html>
  );
}


