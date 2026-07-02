import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Caveat, Inter } from "next/font/google";
import { loopwerkSettings } from "@/config/loopwerk";
import { themeToCssVars } from "@/config/loopwerk/theme";
import { LoopwerkFooter } from "@/components/loopwerk/Footer";
import { LoopwerkHeader } from "@/components/loopwerk/Header";
import "./loopwerk.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
});

export const metadata: Metadata = {
  title: loopwerkSettings.metadata.title,
  description: loopwerkSettings.metadata.description,
};

export default function LoopwerkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cssVars = {
    ...themeToCssVars(),
    "--lw-container-max": "72rem",
  } as CSSProperties;

  return (
    <div
      className={`${inter.variable} ${caveat.variable} loopwerk-site min-h-screen font-sans`}
      style={cssVars}
    >
      <LoopwerkHeader />
      <main>{children}</main>
      <LoopwerkFooter />
    </div>
  );
}
