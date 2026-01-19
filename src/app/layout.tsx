import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";
import { SiteHeader } from "@/components/site-header";
import { Footer } from "@/components/footer";
import { Toaster } from "@/components/ui/sonner";
import { SkipLink } from "@/components/skip-link";
import { ScrollProgress } from "@/components/scroll-progress";
import { SmoothScroller } from "@/components/smooth-scroller";

import { ViewTransitions } from "next-view-transitions";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | 프론트엔드 개발자`,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  keywords: ["프론트엔드", "개발자", "포트폴리오", "김현민", "Frontend", "Portfolio", "React", "Next.js"],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  icons: {
    icon: "/placeholder/profile.png",
    shortcut: "/placeholder/profile.png",
    apple: "/placeholder/profile.png",
  },
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [siteConfig.ogImage],
    locale: "ko_KR",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <ViewTransitions>
      <html lang="ko" className="dark" suppressHydrationWarning>
        <body
          className={cn(
            "min-h-screen bg-background font-sans text-foreground antialiased",
            GeistSans.variable,
            GeistMono.variable
          )}
        >
            <SmoothScroller>
              <SkipLink />
              <ScrollProgress />
              <SiteHeader />
              <main id="main-content" className="relative z-10">{children}</main>
              <Footer />
              <Toaster richColors closeButton />
            </SmoothScroller>
        </body>
      </html>
    </ViewTransitions>
  );
}
