import type { Metadata, Viewport } from "next";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";
import { Inter as FontSans, JetBrains_Mono as FontMono } from "next/font/google";

import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { GoogleTagManager } from "@next/third-parties/google";

// Configure font with display: swap for better loading performance
const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap", // Add display swap for better font loading
  preload: true,   // Ensure font preloading
});

const fontMono = FontMono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  preload: true,
});

const DESCRIPTION =
  "Soumya (S Soumyakanta) - Versatile full stack developer specializing in React, Next.js, Node.js, and Golang from Bhubaneswar, India. Creating responsive web applications with modern technologies.";

export const metadata: Metadata = {
  // Resolves relative URLs (preview image, canonicals) to the live domain.
  metadataBase: new URL(SITE_URL),
  title: "S Soumyakanta | Full Stack Developer",
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  keywords: "Soumya, S Soumyakanta, full stack developer, React developer, Next.js, Node.js, Golang, Go programming, web development, Bhubaneswar, frontend developer, backend developer",
  // Defaults for link previews; pages that set their own openGraph must
  // repeat the image, because Next replaces (not merges) the object.
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
    url: "/",
    title: "S Soumyakanta | Full Stack Developer",
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    site: "@s_soumyakanta",
    creator: "@s_soumyakanta",
    images: [OG_IMAGE.url],
  },
  icons: {
    icon: [
      { url: "/favicon/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: { url: "/favicon/apple-touch-icon.png", sizes: "180x180" },
  },
  manifest: "/favicon/site.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(fontSans.variable, fontMono.variable)}
    >
      <head>
        <meta name="theme-color" content="#000000" />
        {/* Add preconnect hints for external resources */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Add content size dimensions to prevent layout shift */}
        <style dangerouslySetInnerHTML={{
          __html: `
            :root {
              --min-height-body: 100vh;
            }
            body {
              min-height: var(--min-height-body);
            }
          `
        }} />
      </head>
      <body
        className={cn(
          "min-h-screen w-full text-foreground font-sans antialiased bg-[hsl(var(--background))]",
        )}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark" // Monochrome matte surface only — there is no light variant
          enableSystem={false}
          disableTransitionOnChange // Add this to prevent flicker during theme transitions
        >
          {children}
        </ThemeProvider>
        <GoogleTagManager gtmId="GTM-NRMNQ5M5" />
      </body>
    </html>
  );
}
