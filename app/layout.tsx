import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./sections/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rwenzori Action Friends For Nature | Community-Based Organization",
  description:
    "Rwenzori Action Friends For Nature is a community-based organization in Kyarumba, Kasese District, Uganda. We protect the environment, improve agriculture, promote gender equity, and empower our community through sustainable development.",
  keywords: [
    "Rwenzori",
    "Kasese",
    "Uganda",
    "environmental conservation",
    "community organization",
    "gender equity",
    "agriculture",
    "Kyarumba",
  ],
  openGraph: {
    title: "Rwenzori Action Friends For Nature",
    description: "Protecting the Rwenzori Mountains and empowering our community since our founding.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-cream">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
