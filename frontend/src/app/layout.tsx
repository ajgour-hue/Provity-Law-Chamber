import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import MobileContactBar from "@/components/layout/MobileContactBar";
import BookingModalProvider from "@/components/booking/BookingModalProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PROBITY Law Chamber | Legal Counsel",
  description:
    "PROBITY Law Chamber, founded in 2016 by Adv. R.N. Mishra. Corporate, civil, criminal, family, property and banking matters.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${sourceSerif.variable} antialiased`}
      >
        <BookingModalProvider>
          {children}
          <MobileContactBar />
        </BookingModalProvider>
      </body>
    </html>
  );
}
