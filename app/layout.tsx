import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: "Free 1:1 Digital Marketing Consultation",
  description:
    "Get a customized growth strategy for your business with a free 1:1 digital marketing consultation.",
  openGraph: {
    title: "Stop Guessing Your Marketing",
    description:
      "Free 1:1 digital marketing consultation for business owners who want more customers, more inquiries, and more consistent growth.",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "LS Digital Marketing"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Stop Guessing Your Marketing",
    description:
      "Get a customized growth strategy for your business with a free 1:1 digital marketing consultation.",
    images: ["/logo.png"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
