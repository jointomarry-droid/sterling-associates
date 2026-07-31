import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ensureDatabase } from "@/lib/bootstrap";

ensureDatabase();

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://sterling-associates.example"
  ),
  title: {
    default: "Sterling & Associates | Advocates & Solicitors",
    template: "%s | Sterling & Associates",
  },
  description:
    "Sterling & Associates is a full-service law firm providing strategic counsel in corporate law, criminal defense, family law, real estate, and more.",
  keywords: [
    "law firm",
    "attorneys",
    "lawyers",
    "legal services",
    "corporate law",
    "family law",
    "criminal defense",
  ],
  openGraph: {
    type: "website",
    siteName: "Sterling & Associates",
    title: "Sterling & Associates | Advocates & Solicitors",
    description:
      "Trusted counsel for individuals and businesses since 1989.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sterling & Associates | Advocates & Solicitors",
    description:
      "Trusted counsel for individuals and businesses since 1989.",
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
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} antialiased`}
    >
      <body className="flex min-h-svh flex-col bg-paper text-navy-900">
        {children}
      </body>
    </html>
  );
}
