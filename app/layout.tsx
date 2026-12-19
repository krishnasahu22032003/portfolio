
import type { Metadata, Viewport } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import Header from "@/components/landing/Header";
import Quotes from "@/components/ui/QuotesSection";
import Footer from "@/components/ui/Footer";
import StructuredData from "@/components/StructuredData";
import SmoothScroll from "@/components/ui/SmoothScroll ";
import { ViewTransitions } from "next-view-transitions";
import { GoogleAnalytics } from "@next/third-parties/google";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://krishnastack.com";
const siteName = "Krishna Sahu";

const siteDescription =
  "Building and scaling full-stack products, backend systems and AI-powered applications. Explore my projects, engineering experience and technical work.";

const pageTitle = "Krishna Sahu | Full-Stack Software Engineer";

const ogImage = "/og-image.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: pageTitle,
    template: "%s | Krishna Sahu",
  },

  description: siteDescription,

  category: "technology",
  referrer: "origin-when-cross-origin",

  manifest: "/manifest.json",
  publisher: siteName,

  keywords: [
    "Krishna Sahu",
    "Krishna Sahu Portfolio",
    "Full-Stack Software Engineer",
    "Full Stack Developer",
    "Frontend Engineer",
    "Backend Engineer",
    "DevOps Engineer",
    "AI Engineer",
    "Next.js Developer",
    "Node.js Developer",
    "React Developer",
    "Software Engineer Portfolio",
  ],

  authors: [
    {
      name: siteName,
      url: siteUrl,
    },
  ],

  creator: siteName,
  applicationName: siteName,

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: pageTitle,
    description: siteDescription,
    siteName,

    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Krishna Sahu — Full-Stack Software Engineer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: siteDescription,
    images: [ogImage],
    creator: "@krishnasahu2203",
    site: "@krishnasahu2203",
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: [
    {
      media: "(prefers-color-scheme: light)",
      color: "#fcfcfc",
    },
    {
      media: "(prefers-color-scheme: dark)",
      color: "#0a0a0a",
    },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html
        lang="en"
        suppressHydrationWarning
        className={geistMono.variable}
      >
        <body className="flex min-h-screen flex-col font-body">
          <StructuredData />

          <ThemeProvider>
            <SmoothScroll />
            <Header />

            <main className="flex-1 px-4">
              {children}
            </main>

            <Quotes />
            <Footer />
          </ThemeProvider>

          <GoogleAnalytics
            gaId={process.env.NEXT_PUBLIC_GA_ID!}
          />
        </body>
      </html>
    </ViewTransitions>
  );
}
