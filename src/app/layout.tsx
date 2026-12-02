import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Spotlight } from "@/components/organisms/Spotlight";
import { siteConfig } from "@/config/site";
import { ThemeProvider } from "@/providers/ThemeProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${siteConfig.name} · ${siteConfig.role}`,
  description: siteConfig.tagline,
  authors: [{ name: siteConfig.name }],
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.tagline,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // next-themes sets the class on <html> before React loads
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="bg-background font-sans text-muted transition-colors duration-300 selection:bg-accent/30 selection:text-fg">
        <ThemeProvider>
          <Spotlight />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
