import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Shippori_Mincho } from "next/font/google";
import { site } from "@/data/site";
import "../globals.css";

/*
 * Landing pages for QR codes and posts: one light page each, without the
 * site's header, menu and footer. A small link leads to the main site.
 */

const mincho = Shippori_Mincho({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-mincho",
  display: "swap",
  preload: false,
});

const gaId = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: "NAMI",
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#F2E8D9",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-lang="en" className={mincho.variable}>
      <body>
        {children}
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}
        <Script src="/js/nami.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
