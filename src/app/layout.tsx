import type { Metadata } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import "./globals.css";
import { SEO } from "@/lib/constants";
import { AppLanguageProvider } from "@/contexts/LanguageContext";
import { ThemeProvider } from "@/contexts/ThemeContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: SEO.title,
  description: SEO.description,
  keywords: [
    "Vitor Orsini",
    "portfolio",
    "desenvolvedor frontend",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
    "Canvas 2D",
    "React",
    "JavaScript",
    "desenvolvedor full-stack",
    "site pessoal",
    "curriculum online",
  ] as const,
  icons: { icon: "/images/logo.png" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={inter.variable}
      data-theme="light"
      suppressHydrationWarning
    >
      <body className="bg-primary text-text-primary">
        <ThemeProvider>
          <AppLanguageProvider>{children}</AppLanguageProvider>
        </ThemeProvider>
        <Script
          id="theme-preference"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `try { var savedTheme = localStorage.getItem("theme"); var deviceTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"; document.documentElement.dataset.theme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : deviceTheme; } catch { document.documentElement.dataset.theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"; }`,
          }}
        />
      </body>
    </html>
  );
}
