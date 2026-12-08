import type { Metadata } from "next";
import "../globals.css";
import { fontVars } from "@/lib/fonts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  robots: { index: false, follow: true },
  alternates: { canonical: "/en/" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${fontVars} antialiased`}>{children}</body>
    </html>
  );
}
