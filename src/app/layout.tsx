import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { WatchLaterProvider } from "@/context/WatchLaterContext";
import { CustomVideosProvider } from "@/context/CustomVideosContext";
import { AppShell } from "@/components/AppShell";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NextStream — Developer Video Learning Platform",
  description:
    "A focused, distraction-free streaming platform built with Next.js, TypeScript, and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <CustomVideosProvider>
          <WatchLaterProvider>
            <AppShell>{children}</AppShell>
          </WatchLaterProvider>
        </CustomVideosProvider>
      </body>
    </html>
  );
}
