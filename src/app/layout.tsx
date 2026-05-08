import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import {
  siteDescription,
  siteShortDescription,
  siteTitle,
  siteUrl,
} from "@/lib/site";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const metadataBase = siteUrl();

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: siteTitle,
    template: `%s · ${siteTitle}`,
  },
  description: siteShortDescription,
  applicationName: siteTitle,
  robots: { index: true, follow: true },
  alternates: {
    canonical: metadataBase.origin + "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: metadataBase.origin,
    siteName: siteTitle,
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteShortDescription,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f4f5" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[var(--surface)] text-zinc-950 flex flex-col dark:bg-zinc-950 dark:text-zinc-50">
        {children}
      </body>
    </html>
  );
}
