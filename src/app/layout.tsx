import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mayer & Partner — Steuerberatung Frankfurt",
  description: "Steuerberatungskanzlei in Frankfurt. Jahresabschlüsse, Steuererklärungen, Unternehmensberatung. Persönlich, kompetent, zuverlässig.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
