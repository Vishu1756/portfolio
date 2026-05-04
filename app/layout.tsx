import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vishal's — Full Stack Developer",
  description:
    "Portfolio of Vishal's, a Full Stack Developer specializing in React, Next.js, and Node.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-background text-foreground antialiased">
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
