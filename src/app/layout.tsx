import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Design2Code AI — Convert Any Design to Production-Ready Code",
  description:
    "Transform Figma designs, screenshots, wireframes, and hand-drawn sketches into pixel-perfect React, Next.js, and TypeScript code with 98%+ visual accuracy using AI.",
  keywords: [
    "design to code",
    "figma to code",
    "AI code generation",
    "React component generator",
    "UI automation",
    "frontend AI",
  ],
  authors: [{ name: "Design2Code AI" }],
  openGraph: {
    title: "Design2Code AI",
    description: "Convert any design into production-ready frontend code",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Design2Code AI",
    description: "Convert any design into production-ready frontend code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
