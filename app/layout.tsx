import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const gothic = localFont({
  src: "./CenturyGothic.ttf",
  display: "swap",
  variable: "--font-gothic",
  fallback: ["Questrial", "Avenir Next", "Futura", "sans-serif"],
});

export const metadata: Metadata = {
  title: "When Souls Align — Jasmin Niedan Martinez",
  description:
    "Break free and be you. 1:1 mentorship, breathwork, Kundalini Yoga, sacred offerings and Ayurveda with Jasmin Niedan Martinez.",
  icons: { icon: "/img/logo-gold.png" },
};

export const viewport: Viewport = { themeColor: "#15120f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={gothic.variable}>
      <body>{children}</body>
    </html>
  );
}
