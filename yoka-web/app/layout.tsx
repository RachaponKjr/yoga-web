import type { Metadata } from "next";
import { SITE_URL, SITE_NAME, DEFAULT_DESCRIPTION } from "@/lib/seo";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import ScrollTop from "@/components/layout/scroll-top";
import TanstackProvider from "@/providers/TanstackProvider";
import { Toaster } from "sonner";
import AuthHydrator from "@/components/AuthHydrator";
import { headers } from "next/headers";
import Footer from "@/components/layout/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SEO_TITLE = "Yoga in Rawai, Phuket | Yoga By Niti";

const SEO_DESCRIPTION =
  "Join yoga classes in Rawai, Phuket at Yoga By Niti. Explore classes for beginners and experienced practitioners, plus wholesome food from our kitchen.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: SEO_TITLE,
    template: `%s | ${SITE_NAME}`,
  },

  description: SEO_DESCRIPTION,

  keywords: [
    "Yoga By Niti",
    "yoga rawai",
    "yoga rawai phuket",
    "yoga phuket",
    "yoga classes in Rawai",
    "yoga classes in Phuket",
    "yoga studio Phuket",
    "yoga for beginners",
    "โยคะ ภูเก็ต",
    "โยคะ ราไวย์",
  ],

  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_GB",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [
      {
        url: "/opengraph-image",
        alt: "Yoga By Niti — Yoga Studio in Rawai, Phuket",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: ["/opengraph-image"],
  },

  icons: {
    icon: [
      {
        url: "/favicon.ico",
        sizes: "any",
      },
    ],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = await headers();
  const userStr = headersList.get("x-user-profile");

  let user = null;
  if (userStr) {
    try {
      user = JSON.parse(userStr);
    } catch (e) {
      console.error("Parse user error", e);
    }
  }
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#F5F5F5]`}
      >
        <TanstackProvider>
          <AuthHydrator user={user} />
          <Navbar />
          {children}
          <ScrollTop />
          <Toaster />
          <Footer />
        </TanstackProvider>
      </body>
    </html>
  );
}
