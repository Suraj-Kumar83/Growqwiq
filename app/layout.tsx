import type { Metadata } from "next";
import Script from "next/script";
import { Manrope } from "next/font/google";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import StructuredData from "@/components/seo/StructuredData";
import { ProjectInquiryProvider } from "@/components/contact/ProjectInquiryProvider";

import "./globals.css";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://growqwiq.com"),

  title: {
    default: "Growqwiq | Web Development & Digital Growth Agency",
    template: "%s",
  },

  description:
    "Growqwiq builds high-performance websites, e-commerce experiences and digital growth solutions for businesses, institutions and growing brands.",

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
    title: "Growqwiq | Web Development & Digital Growth Agency",
    description:
      "Growqwiq builds high-performance websites, e-commerce experiences and digital growth solutions for businesses, institutions and growing brands.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Growqwiq — Web Development & Digital Growth Agency",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Growqwiq | Web Development & Digital Growth Agency",
    description:
      "Web development, e-commerce, SEO and digital growth solutions from Growqwiq.",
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
    <html lang="en-IN" className={manrope.variable}>
      <body className="min-h-screen bg-white font-sans antialiased">

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-25BRFSE965"
          strategy="afterInteractive"
        />

        <Script
          id="google-analytics"
          strategy="afterInteractive"
        >
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-25BRFSE965');
          `}
        </Script>

        <StructuredData />

        <ProjectInquiryProvider>
          <Header />

          {children}

          <Footer />
          <WhatsAppFloat/>
        </ProjectInquiryProvider>
      </body>
    </html>
  );
}