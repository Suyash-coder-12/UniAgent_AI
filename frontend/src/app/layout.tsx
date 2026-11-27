import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const plusJakarta = localFont({
  src: "../fonts/plus-jakarta.woff2",
  weight: "300 800",
  variable: "--font-jakarta",
  display: "swap",
});

const inter = localFont({
  src: "../fonts/inter.woff2",
  weight: "300 700",
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "../fonts/jetbrains-mono.woff2",
  weight: "400 500",
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "UniAgent AI — Unified Multi-Agent Orchestrator",
  description:
    "UniAgent AI routes natural-language prompts across Data, Coding, PDF, Study, Research, Writing, and Career agents into one dynamic artifact canvas.",
};

export const viewport: Viewport = {
  themeColor: "#050508",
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
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#050508] text-[#f5f5f8] font-sans antialiased selection:bg-[#f27c22]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
