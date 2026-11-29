import Footer from "@/Components/Footer";
import Navbar from "@/Components/Navbar";
import VoidCat from "@/Components/VoidCat";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Analytics } from "@vercel/analytics/next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
  adjustFontFallback: true,
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-display",
  adjustFontFallback: true,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
  variable: "--font-jetbrains",
  adjustFontFallback: true,
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div
      className={`${inter.variable} ${jetbrainsMono.variable} ${instrument.variable} ${inter.className} min-h-screen bg-background text-foreground`}
    >
      <Navbar />
      <main className="min-h-screen">
        <Component {...pageProps} />
      </main>
      <VoidCat />
      <Analytics />
      <Footer />
    </div>
  );
}
