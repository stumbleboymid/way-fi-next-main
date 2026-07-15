import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ScrollToTop } from "@/components/ScrollToTop";
import CookieConsent from "@/components/CookieConsent";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Wayfia | Ecosistemas Digitales con IA",
  description: "Agencia de Ecosistemas Digitales: Desarrollo de Software, Automatización con n8n y Agentes de IA Inteligentes. Potenciamos tu empresa con tecnología de vanguardia.",
  icons: {
    icon: "/images/way-fi/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} antialiased`}
      >
        <ThemeProvider>
          <ScrollToTop />
          {children}
          <CookieConsent />
        </ThemeProvider>
      </body>
    </html>
  );
}
