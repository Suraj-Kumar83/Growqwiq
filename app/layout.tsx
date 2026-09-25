import type { Metadata } from "next";
import { Manrope } from "next/font/google";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import {
  ProjectInquiryProvider,
} from "@/components/contact/ProjectInquiryProvider";

import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://growqwiq.com"),

  title: {
    default:
      "Growqwiq | Web Development & Digital Growth Agency",
    template: "%s | Growqwiq",
  },

  description:
    "Growqwiq is a web development and digital growth agency helping businesses build high-performance websites, e-commerce experiences and digital growth systems.",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://growqwiq.com",
    siteName: "Growqwiq",

    title:
      "Growqwiq | Web Development & Digital Growth Agency",

    description:
      "Build better digital experiences, reach the right audience and grow your business with Growqwiq.",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt:
          "Growqwiq — Web Development & Digital Growth Agency",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Growqwiq | Web Development & Digital Growth Agency",

    description:
      "Web development, e-commerce, SEO and digital growth solutions for businesses across India.",

    images: ["/og-image.jpg"],
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={manrope.variable}
    >
      <body className="min-h-screen bg-white font-sans antialiased">

        <ProjectInquiryProvider>

          <Header />

          <main className="flex-1">
            {children}
          </main>

          <Footer />

        </ProjectInquiryProvider>

      </body>
    </html>
  );
}