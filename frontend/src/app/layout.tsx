import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-messina-mono", // Using JetBrains Mono as a fallback for Messina Mono
  display: "swap",
});

export const metadata: Metadata = {
  title: "ForgeAgent AI - Autonomous Data Engineering",
  description: "The Autonomous Data Engineering & Analytics Crew. End-to-end AI pipeline tanpa intervensi manusia, powered by AMD Instinct™ MI300X.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-white text-charcoal dark:bg-charcoal dark:text-white transition-colors duration-500`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
