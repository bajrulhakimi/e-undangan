import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { AppChrome } from "@/components/app-chrome";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Undangin - Undangan Online Digital",
  description:
    "Marketplace template undangan online modern untuk pernikahan, ulang tahun, wisuda, aqiqah, engagement, dan acara lainnya.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <AppChrome>{children}</AppChrome>
      </body>
    </html>
  );
}
