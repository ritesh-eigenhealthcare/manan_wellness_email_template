import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const DESCRIPTION =
  "Design Manan Wellness emails on a visual canvas, preview them on desktop and mobile, and export email-safe HTML.";

export const metadata: Metadata = {
  applicationName: "Manan Email Studio",
  title: { default: "Manan Email Studio · Manan Wellness", template: "%s · Manan Email Studio" },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "Manan Email Studio",
    title: "Manan Email Studio · Manan Wellness",
    description: DESCRIPTION,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
