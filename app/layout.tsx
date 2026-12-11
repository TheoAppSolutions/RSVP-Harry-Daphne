import type { Metadata } from "next";
import localFont from "next/font/local";
import { EVENT } from "@/lib/event";
import "./globals.css";

const serif = localFont({ src: "../fonts/cormorant-garamond-latin.woff2", weight: "300 600", variable: "--font-serif" });
const sans = localFont({ src: "../fonts/jost-latin.woff2", weight: "300 500", variable: "--font-sans" });
const script = localFont({ src: "../fonts/dancing-script-latin.woff2", variable: "--font-script" });

export const metadata: Metadata = {
  title: `${EVENT.groom} & ${EVENT.bride} | Wedding Invitation`,
  description: `Join us on ${EVENT.date} at ${EVENT.time} at ${EVENT.venue} to celebrate our wedding.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={`${serif.variable} ${sans.variable} ${script.variable}`}>{children}</body></html>;
}
