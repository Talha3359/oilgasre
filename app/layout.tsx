import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/lib/LanguageContext";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "OilGasRE - Oil, Gas & Renewable Energy Intelligence",
  description: "Your comprehensive source for oil, gas, and renewable energy news, market analysis, and expert insights. Stay informed about the future of energy.",
  keywords: ["oil", "gas", "renewable energy", "energy markets", "solar", "wind", "EV", "climate"],
  authors: [{ name: "OilGasRE" }],
  openGraph: {
    type: "website",
    title: "OilGasRE - Energy Intelligence Platform",
    description: "Latest news and analysis on oil, gas, and renewable energy markets",
    siteName: "OilGasRE",
  },
  twitter: {
    card: "summary_large_image",
    title: "OilGasRE - Energy Intelligence Platform",
    description: "Latest news and analysis on oil, gas, and renewable energy markets",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <LanguageProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow bg-gray-50">{children}</main>
            <Footer />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
