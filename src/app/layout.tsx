import type { Metadata, Viewport } from "next";
import {
  Playfair_Display,
  Cormorant_Garamond,
  Cinzel,
  Great_Vibes,
} from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Iin & Cakra — The Wedding",
  description: "Undangan pernikahan digital Iin & Cakra. Dengan memohon rahmat Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri resepsi pernikahan kami.",
  keywords: ["undangan digital", "wedding invitation", "Iin", "Cakra", "pernikahan"],
  authors: [{ name: "Iin & Cakra" }],
  openGraph: {
    title: "Iin & Cakra — The Wedding",
    description: "Sabtu, 26 Desember 2026 — Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan do'a restu kepada kami.",
    type: "website",
    images: [
      {
        url: "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/CAKRA-IIN/1.jpg",
        width: 1200,
        height: 1200,
        alt: "Iin & Cakra — The Wedding",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Iin & Cakra — The Wedding",
    description: "Sabtu, 26 Desember 2026 — Undangan pernikahan Iin & Cakra",
    images: ["https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/CAKRA-IIN/1.jpg?tr=w-1200,h-630,cm-fill,fo-center,q-80"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${cormorant.variable} ${cinzel.variable} ${greatVibes.variable} antialiased bg-white text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
