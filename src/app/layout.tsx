import type { Metadata } from "next";
import { Cormorant_Garamond, Jost, Tangerine } from "next/font/google";
import { CartProvider } from "@/components/cart";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PromoStrip } from "@/components/promo";
import { getPromo, site } from "@/data";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
});

// Headings: an Italian chancery hand.
const tangerine = Tangerine({
  variable: "--font-tangerine",
  subsets: ["latin"],
  weight: "700",
});

// Shop pages are pre-built; the Pod (/pod) refreshes them on every save, and this hourly
// refresh is a fallback that also keeps the free Supabase project active.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: { default: site.name, template: `%s — ${site.name}` },
  description: site.tagline,
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const promo = await getPromo();
  return (
    <html
      lang="en-AU"
      className={`${cormorant.variable} ${jost.variable} ${tangerine.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col font-serif text-lg">
        <CartProvider>
          {promo && <PromoStrip promo={promo} />}
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
