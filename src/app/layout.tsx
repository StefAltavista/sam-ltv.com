import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/Footer";
import Background from "@/components/Background";

export const metadata: Metadata = {
  title: "SamLTV",
  description: "Audio Portfolio",
  openGraph: {
    title: "SamLTV",
    description: "Audio Portfolio",
    url: "https://sam-ltv.vercel.app/",
    siteName: "SamLTV",
    images: [
      {
        url: "https://sam-ltv.vercel.app/images/logo.png",
        width: 1200,
        height: 630,
        alt: "SamLTV - Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SamLTV",
    description: "Audio Portfolio",
    images: ["https://sam-ltv.vercel.app/images/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Background />
        {children}
        <Footer />
      </body>
    </html>
  );
}
