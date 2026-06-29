import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "EcoShrimp — Platform Daur Ulang Limbah Udang",
  description:
    "EcoShrimp adalah platform digital untuk pengelolaan dan daur ulang limbah udang menjadi produk bernilai ekonomi tinggi. Pilot project di Banda Aceh.",
  keywords: ["ecoshrimp", "limbah udang", "daur ulang", "waste exchange", "banda aceh"],
  authors: [{ name: "EcoShrimp" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} antialiased`}>
      <body className="min-h-dvh flex flex-col bg-background text-foreground overflow-x-hidden">
        <Navbar />
        
        {/* Konten Utama */}
        <main className="grow w-full bg-gray-50/30">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
