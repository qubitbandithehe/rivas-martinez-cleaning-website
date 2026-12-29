import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { BUSINESS, SITE_URL } from "@/lib/business";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#173227",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BUSINESS.name} | Cleaning Services in Houston, TX`,
    template: `%s | ${BUSINESS.name}`,
  },
  description:
    "Rivas Martinez Cleaning Services provides residential and workspace cleaning enquiries in Houston, Texas. Rated 4.8/5 across 213 Google reviews. Call +1 (281) 908-8284 or request a quote.",
  keywords: [
    "Rivas Martinez Cleaning Services",
    "cleaning services Houston TX",
    "house cleaning Houston",
    "residential cleaning Houston 77034",
    "office cleaning Houston",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: BUSINESS.name,
    title: `${BUSINESS.name} | Houston, TX`,
    description:
      "Detail-focused residential and workspace cleaning in Houston, Texas. Rated 4.8/5 across 213 Google reviews. Call +1 (281) 908-8284 to request a quote.",
    images: [
      {
        url: "/images/hero-interior.jpg",
        width: 1600,
        height: 900,
        alt: "Clean, sunlit modern living room interior representing Rivas Martinez Cleaning Services in Houston, TX",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BUSINESS.name} | Houston, TX`,
    description:
      "Residential and workspace cleaning in Houston, TX. Rated 4.8/5 across 213 Google reviews.",
    images: ["/images/hero-interior.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-forest focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-ivory focus:shadow-lg"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
