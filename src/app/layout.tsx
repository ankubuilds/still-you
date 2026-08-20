import type { Metadata } from "next";
import "./globals.css";
import RoseAtmosphere from "@/components/atmosphere/RoseAtmosphere";
import PageTransition from "@/components/PageTransition";
import MusicPlayer from "@/components/MusicPlayer";

export const metadata: Metadata = {
  title: "Still You",
  description: "A story of us.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="relative min-h-screen overflow-x-hidden bg-[#12070d]">
        {/* Global romantic atmosphere */}
        <RoseAtmosphere />

        {/* Every page/chapter appears above it */}
        <div className="relative z-10">
          <PageTransition>
    {children}
  </PageTransition>
  <MusicPlayer />
        </div>
      </body>
    </html>
  );
}