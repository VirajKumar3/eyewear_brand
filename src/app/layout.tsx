import type { Metadata } from "next";
import { Jost } from "next/font/google";
import "./theme.css";
import "./globals.css";
import Script from "next/script";
import ThemeInitializer from "@/components/ThemeInitializer";

const jost = Jost({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-jost",
});

export const metadata: Metadata = {
  title: "Optix | Landing, Ecommerce & Business Template",
  description: "Optix Eyewear Premium E-commerce Store",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" className={jost.variable} suppressHydrationWarning>
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/assets/img/favicons/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/assets/img/favicons/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/assets/img/favicons/favicon-16x16.png" />
        <link rel="shortcut icon" type="image/x-icon" href="/assets/img/favicons/favicon.ico" />
        <link rel="manifest" href="/assets/img/favicons/manifest.json" />
        <meta name="msapplication-TileImage" content="/assets/img/favicons/mstile-150x150.png" />
        <meta name="theme-color" content="#ffffff" />
      </head>
      <body suppressHydrationWarning>
        <main id="top">
          <ThemeInitializer />
          {children}
        </main>

        {/* Scripts */}
        <Script src="/vendors/@popperjs/popper.min.js" strategy="beforeInteractive" />
        <Script src="/vendors/bootstrap/bootstrap.min.js" strategy="beforeInteractive" />
        <Script src="/vendors/is/is.min.js" strategy="beforeInteractive" />
        <Script src="/vendors/feather-icons/feather.min.js" strategy="beforeInteractive" />
      </body>
    </html>
  );
}
