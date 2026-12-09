import Script from "next/script";
import { Shippori_Mincho } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";
import { JsonLd, organizationLd, websiteLd } from "@/components/JsonLd";
import { LangProvider } from "@/lib/i18n";
import type { Lang } from "@/lib/lang";
import { langTag } from "@/lib/lang";

// One typeface for every word on the site, Japanese and English alike:
// Shippori Mincho, a mincho cut from letterpress type
const mincho = Shippori_Mincho({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-mincho",
  display: "swap",
  preload: false,
});

const gaId = process.env.NEXT_PUBLIC_GA_ID;

/** <html> for one language: English at "/", Japanese at "/ja". */
export function SiteShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={langTag(lang)} data-lang={lang} className={mincho.variable}>
      <body>
        <JsonLd data={[organizationLd(lang), websiteLd(lang)]} />
        <LangProvider lang={lang}>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <FloatingContact lang={lang} />
        </LangProvider>
        {/* Google Analytics 4: on only when NEXT_PUBLIC_GA_ID (G-…) is set in netlify.toml */}
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}
        {/* Photo viewer (shared with the static preview) */}
        <Script src="/js/nami.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
