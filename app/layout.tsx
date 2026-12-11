import type { Metadata } from "next";
import { Playfair_Display, Playfair_Display_SC } from "next/font/google";
import "./globals.css";

const serif = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});
const serifSC = Playfair_Display_SC({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-sc",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bhuwana Ubud Hotel — Inspiring Place for a Better Life",
  description:
    "A holistic retreat among the rice fields of Mas, Ubud. 40 Deluxe Rooms, Kedaton Spa, yoga hall, farm-to-table restaurant and pool.",
  icons: { icon: "/img/logo-icon-blue.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${serif.variable} ${serifSC.variable}`}>
      <body>{children}</body>
    </html>
  );
}
