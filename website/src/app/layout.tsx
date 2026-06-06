import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Royal Swiss Lahore | 5-Star Luxury Near Airport",
  description: "Experience world-class luxury at Royal Swiss Lahore. 310 rooms, premium dining, and Swiss-inspired elegance located just 0.5km from Allama Iqbal International Airport.",
  keywords: ["Royal Swiss Lahore", "5 star hotel Lahore", "Luxury hotel Lahore", "Hotel near Lahore Airport"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-navy">
        {children}
      </body>
    </html>
  );
}
