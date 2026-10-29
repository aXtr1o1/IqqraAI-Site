import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "IQQRA AI | Enterprise Intelligence for Facility Management",
  description:
    "IQQRA AI brings conversational intelligence, operational analytics, asset intelligence and voice interaction into the SmartFM ecosystem — turning facility operations into answers you can understand and decisions you can act on.",
  keywords: [
    "facility management",
    "enterprise intelligence",
    "ASK AI",
    "Nano AI",
    "SmartFM",
    "operational intelligence",
    "asset intelligence",
    "facility analytics",
    "voice intelligence",
  ],
  openGraph: {
    title: "IQQRA AI | Enterprise Intelligence for Facility Management",
    description:
      "Turn facility operations into intelligence you can understand and decisions you can act on.",
    type: "website",
    locale: "en_US",
    siteName: "IQQRA AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "IQQRA AI | Enterprise Intelligence for Facility Management",
    description:
      "Turn facility operations into intelligence you can understand and decisions you can act on.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-obsidian text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
