// src/app/layout.tsx

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
// import InitDemo from "@/components/InitDemo";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Dashboard Chauffeur",
  description: "Dashboard professionnel pour chauffeurs VTC",
  keywords: ["VTC", "Chauffeur", "Dashboard", "Dakar", "Sénégal", "Côte d'ivoire"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>
        {/* <InitDemo /> */}
        {children}
      </body>
    </html>
  );
}
