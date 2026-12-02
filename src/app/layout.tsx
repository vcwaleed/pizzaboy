import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { CartProvider } from "@/components/cart/cart-provider";
import { OrdersProvider } from "@/components/orders/order-provider";
import { AuthProvider } from "@/components/providers/auth-provider";
import { ToastProvider } from "@/components/providers/toast-provider";
import { Header } from "@/components/layout/header";
import { BottomNav } from "@/components/layout/bottom-nav";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pizzboy — Wood-Fired Pizza, DHA Lahore",
  description:
    "Wood-fired pizza made fresh in DHA, Lahore. Browse the menu, customise your pizza and get it hot at your door in about 35 minutes.",
  manifest: "/manifest.json",
  applicationName: "Pizzboy",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Pizzboy",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#c1271b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-paper font-sans text-ink antialiased [color-scheme:light]">
        <AuthProvider>
          <OrdersProvider>
            <CartProvider>
              <ToastProvider>
                <Header />
                <main className="pb-24 md:pb-0">{children}</main>
                <Footer />
                <BottomNav />
              </ToastProvider>
            </CartProvider>
          </OrdersProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
