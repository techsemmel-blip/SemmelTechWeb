import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.semmeltech.com"),
  title: "SemmelTech",
  description:
    "SemmelTech builds clear, modern digital products and intelligent systems.",
  openGraph: {
    title: "SemmelTech",
    description:
      "SemmelTech builds clear, modern digital products and intelligent systems.",
    url: "https://www.semmeltech.com",
    siteName: "SemmelTech",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "SemmelTech",
    description:
      "SemmelTech builds clear, modern digital products and intelligent systems."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
