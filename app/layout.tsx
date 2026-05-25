import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";

export const metadata: Metadata = {
  title: "GameVoucher Hub — Buy Gaming Vouchers Instantly",
  description:
    "Fast, secure e-vouchers for Tanzania, Kenya & South Africa. PlayStation, Xbox, Steam, Google Play, Roblox, PUBG & Free Fire.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
