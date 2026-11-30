import type { Metadata } from "next";
import { googleSansDisplay, poppins, chantalMedium } from "@/lib/fonts";
import { CartProvider } from "@/lib/cart-context";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { PromoBar } from "@/components/PromoBar";
import { PromoPopup } from "@/components/PromoPopup";
import "./globals.css";

export const metadata: Metadata = {
  title: "Follow Jesus",
  description: "Venez, suivez-moi, dit Jésus — Matthieu 4:19",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${googleSansDisplay.variable} ${poppins.variable} ${chantalMedium.variable}`}>
      <body className="bg-paper text-ink font-body antialiased">
        <CartProvider>
          <PromoBar />
          {children}
          <WhatsAppButton />
          <PromoPopup />
        </CartProvider>
      </body>
    </html>
  );
}