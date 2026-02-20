import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/animations/CustomCursor";
import SplashScreen from "@/components/animations/SplashScreen";
import WelcomePopup from "@/components/animations/WelcomePopup";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tripthee Kodag | Python Developer Portfolio",
  description: "Tripthee Kodag - Python Developer seeking internship opportunities. Trained at Avodha with skills in Django, HTML, CSS, Bootstrap, MySQL, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SplashScreen />
        <WelcomePopup />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
