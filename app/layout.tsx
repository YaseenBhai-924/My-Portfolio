import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import WhatsAppButton from "@/components/WhatsAppButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muhammad Yaseen | Full Stack Developer & Software Engineer Portfolio",
  description: "Explore the professional portfolio of Muhammad Yaseen, a passionate Full Stack Developer and BS Software Engineering graduate. Expert in Next.js, MERN stack, Supabase, Azure DevOps, and responsive web design.",
  keywords: ["Muhammad Yaseen", "Full Stack Developer", "Software Engineer Portfolio", "MERN Stack", "Next.js 15", "TypeScript Developer", "Supabase", "Islamabad", "Pakistan"],
  authors: [{ name: "Muhammad Yaseen" }],
  creator: "Muhammad Yaseen",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://my-portfolio.vercel.app",
    title: "Muhammad Yaseen | Full Stack Developer & Software Engineer Portfolio",
    description: "Explore the professional portfolio of Muhammad Yaseen. Expert in Next.js, MERN stack, Supabase, Azure DevOps, and responsive web design.",
    siteName: "Muhammad Yaseen Portfolio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col bg-white dark:bg-dark-bg text-neutral-900 dark:text-neutral-100 transition-colors duration-300">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1 flex flex-col">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
