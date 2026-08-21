import type { Metadata, Viewport } from "next";
import "./globals.css";

import PageTransition from "@/components/PageTransition";
import MusicPlayer from "@/components/MusicPlayer";
import RoseAtmosphere from "@/components/atmosphere/RoseAtmosphere";

export const metadata: Metadata = {
  metadataBase: new URL("https://still-you.ankubuilds.com"),

  title: {
    default: "Still You — A Story of Us",
    template: "%s | Still You",
  },

  description:
    "A little story about us — ten years of memories, moments, distance, and a love that still feels like home.",

  applicationName: "Still You",

  appleWebApp: {
    capable: true,
    title: "Still You",
    statusBarStyle: "black-translucent",
  },

  authors: [
    {
      name: "AnkuBuilds",
      url: "https://ankubuilds.com",
    },
  ],

  creator: "AnkuBuilds",
  publisher: "AnkuBuilds",

  keywords: [
    "Still You",
    "10 years of us",
    "love story",
    "anniversary",
    "interactive love story",
    "romantic website",
  ],

  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },

  openGraph: {
    title: "Still You — A Story of Us",
    description:
      "Ten years of memories. So many versions of us. And somehow... still you.",
    url: "https://still-you.ankubuilds.com",
    siteName: "Still You",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Still You — A Story of Us",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Still You — A Story of Us",
    description:
      "Ten years of memories. So many versions of us. And somehow... still you.",
    images: ["/og-image.png"],
  },

  robots: {
    index: false,
    follow: false,
    nocache: true,

    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      "max-video-preview": -1,
      "max-image-preview": "none",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#170911",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        {/* Global moving atmosphere */}
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <RoseAtmosphere />
        </div>

        {/* Page content */}
        <div className="relative z-10">
          <PageTransition>
            {children}
          </PageTransition>
        </div>

        {/* Global music player */}
        <MusicPlayer />
      </body>
    </html>
  );
}