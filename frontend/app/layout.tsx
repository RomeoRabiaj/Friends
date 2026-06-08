import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Friends — The OS for Business & Community",
    template: "%s — Friends",
  },
  description:
    "The unified platform integrating professional networking, project management, and a services marketplace. Powered by AI to match talent with opportunities.",
  keywords: [
    "professional network",
    "freelance marketplace",
    "project management",
    "AI matching",
    "business OS",
  ],
  openGraph: {
    title: "Friends — The OS for Business & Community",
    description:
      "Integrate professional networking, project management, and a services marketplace into a single AI-powered ecosystem.",
    url: "https://friends.so",
    siteName: "Friends",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Friends — The OS for Business & Community",
    description:
      "The unified operating system for business and community.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} font-body antialiased`}
      >
        {children}
      </body>
    </html>
  );
}