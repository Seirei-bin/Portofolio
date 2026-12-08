import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/context/AppProviders";
import { SmoothScroll } from "@/components/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Bintang Adhiyaksa Maulana — IT Engineer & Fullstack Web Developer",
  description:
    "Portfolio of Bintang Adhiyaksa Maulana: bridging real-world IT & ERP operations with modern fullstack web applications built with Laravel, React, and Next.js.",
  openGraph: {
    title: "Bintang Adhiyaksa Maulana — IT Engineer & Fullstack Web Developer",
    description:
      "IT Engineer & Fullstack Web Developer specializing in Laravel, React, Next.js, SQL Server, and internal business systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased selection:bg-emerald-700/15">
        <AppProviders>
          <SmoothScroll />
          {children}
        </AppProviders>
      </body>
    </html>
  );
}
