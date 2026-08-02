import type { Metadata, Viewport } from "next";
import "./globals.css";
import { OFFICE_NAME, OFFICE_LOCATION } from "@/lib/data";

export const metadata: Metadata = {
  title: {
    default: `${OFFICE_NAME} | استشارات هندسية في جازان`,
    template: `%s | ${OFFICE_NAME}`,
  },
  description:
    "شركة هندسية سعودية معتمدة في جازان، متخصصة في التصميم المعماري والمدني والإشراف الهندسي وتراخيص البناء والاستشارات الهندسية الشاملة.",
  keywords: [
    "استشارات هندسية",
    "مكتب هندسي جازان",
    "تصميم معماري",
    "تراخيص البناء",
    "إشراف هندسي",
    "غازي عباس",
  ],
  openGraph: {
    locale: "ar_SA",
    type: "website",
    title: OFFICE_NAME,
    description: "حلول تصميم واستشارات هندسية شاملة ومتطورة في جازان، السعودية.",
    siteName: OFFICE_NAME,
  },
};

export const viewport: Viewport = {
  themeColor: "#1e3a5f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@200;300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <meta name="geo.region" content="SA" />
        <meta name="geo.placename" content="جازان" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
