import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/component/shared/Navbar";
import Footer from "@/component/Footer";
import { ThemeProvider } from "@/context/ThemeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "RifatBlog — Modern Insights for Developers",
    template: "%s | RifatBlog",
  },
  description:
    "A modern blog covering technology, programming, AI, web development, and more. Written by developers, for developers.",
  keywords: ["blog", "technology", "programming", "web development", "AI", "Next.js"],
  authors: [{ name: "Nabil Ahmad Rifat" }],
  creator: "Nabil Ahmad Rifat",
  metadataBase: new URL("https://rifatblog.dev"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rifatblog.dev",
    siteName: "RifatBlog",
    title: "RifatBlog — Modern Insights for Developers",
    description: "A modern blog covering technology, programming, AI, and web development.",
  },
  twitter: {
    card: "summary_large_image",
    title: "RifatBlog",
    description: "Modern insights for developers.",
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
      className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
