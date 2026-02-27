import type { Metadata } from "next";
import { CartProvider } from "@/components/cart/cart-provider";
import { OrdersProvider } from "@/components/orders/order-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pizzboy - Fresh & Hot Pizza",
  description: "Discover fresh pizza deals, categories and popular picks near you.",
  manifest: "/manifest.json",
  applicationName: "Pizzboy",
  themeColor: "#ee2b2b",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Pizzboy",
  },
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght@100..700,0..1&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[#f8f6f6] text-slate-900 antialiased [color-scheme:light] [font-family:'Plus_Jakarta_Sans',sans-serif]">
        <OrdersProvider>
          <CartProvider>{children}</CartProvider>
        </OrdersProvider>
      </body>
    </html>
  );
}
