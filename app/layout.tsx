import { Suspense } from "react";
import type { Metadata } from "next";
import { Exo } from "next/font/google";
import AnnouncementBar from "./_components/AnnouncementBar/AnnouncementBar";
import Features from "./_components/Features/Features";
import Footer from "./_components/Footer/Footer";
import Navbar from "./_components/Navbar/Navbar";
import AppToaster from "./_components/AppToaster/AppToaster";
import CompareBar from "./_components/Compare/CompareBar";
import CartDrawer from "./_components/CartDrawer/CartDrawer";
import "./globals.css";
import { cn } from "@/lib/utils";
import Providers from "./_components/Providers";
import { baseOpenGraph, siteName, siteUrl } from "./seo";
const exo = Exo({
  variable: "--font-exo",
  subsets: ["latin"],
});

const description =
  "Shop fashion, electronics and everyday essentials from top brands, with great prices and fast delivery.";

// Defaults for every page. app/opengraph-image.tsx adds the share image.
export const metadata: Metadata = {
  metadataBase: siteUrl, // turns "/opengraph-image" into a full https://... link
  title: "FreshCart | Shop Smarter, Live Fresher",
  description,
  applicationName: siteName,
  keywords: ["online shopping", "fashion", "electronics", "Egypt", "FreshCart"],
  openGraph: {
    ...baseOpenGraph,
    title: "FreshCart | Shop Smarter, Live Fresher",
    description,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("font-sans", exo.variable)}>
      <body className="min-h-screen bg-white font-sans font-medium text-gray-700 antialiased">
        <Providers>
          <AnnouncementBar />
          <Navbar />
          {children}
          <Features />
          <Footer />
          {/* CompareBar reads the URL (usePathname): with cacheComponents that
              must sit in <Suspense>, or the build can't prerender the pages */}
          <Suspense fallback={null}>
            <CompareBar />
          </Suspense>
          <CartDrawer />
          <AppToaster />
        </Providers>
      </body>
    </html>
  );
}
