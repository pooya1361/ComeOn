import Header from "@/components/Header";
import { HydratePlayer } from "@/components/HydratePlayer";
import "@/lib/fontawesome";
import { ReduxProvider } from "@/lib/redux-provider";
import type { Metadata } from "next";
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
  title: "ComeOn Javascript Test",
  description: "ComeOn group",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ReduxProvider>
          <Header />
          <HydratePlayer />
          {children}
        </ReduxProvider>
      </body>
    </html>
  );
}
