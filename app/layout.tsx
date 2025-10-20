import React from "react";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kaoutar EL HAZZAT | Software Engineering Student",
  description:
    "Portfolio of Kaoutar EL HAZZAT – Engineering student specializing in Data, AI, and Software Development.",
  generator: "v0.app",
  keywords: [
    "Data Engineer",
    "AI Engineer",
    "Software Engineer",
    "DevOps",
    "Full Stack Developer",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${GeistSans.variable} ${GeistMono.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
