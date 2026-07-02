import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Loopwerk",
    template: "%s | Loopwerk",
  },
  description:
    "Loopwerk — installatie en onderhoud voor verwarming en sanitair in Winterswijk.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className={`${inter.variable} font-sans`}>{children}</body>
    </html>
  );
}
