import type { Metadata } from "next";
import { Lora, Outfit } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://campsa.co.za"),
  title: {
    default: "CampSA | Camping gear, hire & trailers — Cape Town",
    template: "%s | CampSA",
  },
  description:
    "CampSA.co.za — shop camping gear, hire fully equipped bundles, and rent camping trailers from Cape Town.",
  openGraph: {
    title: "CampSA — Cape Town camping gear, hire & trailers",
    description:
      "Outdoor retail, flexible gear rental, and equipped trailer holidays across the Western Cape.",
    locale: "en_ZA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-ZA"
      className={`${outfit.variable} ${lora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--campsa-cream)] text-[var(--campsa-forest)]">
        <Providers>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
