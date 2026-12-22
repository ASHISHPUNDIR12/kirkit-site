import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kirkit - Offline-First Cricket Scoring & Career Stats",
  description:
    "Ball-by-ball scoring, wagon wheels, live shareable scorecards, PDF exports, and verified career stats, even when your ground has zero signal.",
  icons: {
    icon: "/kirkit.webp",
    apple: "/kirkit.webp",
  },
  openGraph: {
    title: "Kirkit - Score every ball. Wherever you play.",
    description:
      "Offline-first cricket scoring and career-stats mobile app built for gully, street, turf, and weekend cricket.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#102E26",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-canvas text-ink">
        <MotionProvider>{children}</MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
