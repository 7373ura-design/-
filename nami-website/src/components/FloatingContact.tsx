import { site } from "@/data/site";
import { InstagramIcon, MailIcon } from "@/components/SocialIcons";
import type { Lang } from "@/lib/lang";
import { tr } from "@/lib/tr";

function WhatsAppIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.3z" />
      <path d="M9 8.3c.2-.5.6-.6.9-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.7l-.5.6c.6 1.2 1.6 2.2 2.8 2.8l.6-.5c.2-.2.5-.2.7-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.7-.6.9-.7.4-1.6.4-2.6 0a9 9 0 0 1-4.9-4.9c-.4-1-.4-1.9 0-2.6z" />
    </svg>
  );
}

function LineIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M12 3.5c-5 0-9 3.2-9 7.2 0 3.6 3.2 6.6 7.5 7.1.3.1.7.2.8.5.1.2 0 .6 0 .8l-.1.8c0 .2-.2.9.8.5s5.3-3.1 7.2-5.4c1.3-1.4 1.8-2.8 1.8-4.3 0-4-4-7.2-9-7.2z" />
      <path d="M7.5 9v3.3h1.8M10.8 9v3.3M12.8 12.3V9l2.3 3.3V9M18 9h-1.7v3.3H18M16.3 10.6H18" strokeLinecap="round" />
    </svg>
  );
}

function WeChatIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M9.5 4.5c-3.9 0-7 2.5-7 5.6 0 1.8 1 3.3 2.6 4.3l-.6 2 2.3-1.2c.8.2 1.7.4 2.7.4" />
      <path d="M15.3 9.2c-3.4 0-6.1 2.2-6.1 4.9s2.7 4.9 6.1 4.9c.7 0 1.4-.1 2-.3l2 1.1-.5-1.8c1.5-.9 2.5-2.3 2.5-3.9 0-2.7-2.7-4.9-6-4.9z" />
      <circle cx="7" cy="8.6" r=".6" fill="currentColor" /><circle cx="11.6" cy="8.6" r=".6" fill="currentColor" />
      <circle cx="13.2" cy="13.2" r=".5" fill="currentColor" /><circle cx="17.3" cy="13.2" r=".5" fill="currentColor" />
    </svg>
  );
}

/**
 * Contact buttons that stay on the right while scrolling. Each one opens its
 * app the same way Instagram does: a normal web link in a new window, which a
 * phone hands straight to the app (LINE opens its add-friend screen, WhatsApp
 * the chat). On a computer LINE and WeChat show their QR code to scan. WeChat has no web link to a profile, so on a
 * phone it shows the QR with steps and a button that opens WeChat. Email opens
 * the mail app. `inline` lays them out as a row in the page instead.
 */
export function FloatingContact({ lang, inline = false }: { lang: Lang; inline?: boolean }) {
  const btn =
    "flex h-12 w-12 items-center justify-center rounded-full bg-navy text-paper shadow-lg ring-1 ring-paper/30 transition-transform hover:scale-105 hover:bg-deep";
  const scan = tr({ ja: "スマートフォンで読み取ってください", en: "Scan with your phone" }, lang);
  const wechatSteps = tr(
    { ja: "QRコードを長押しして保存し、WeChatの「スキャン」→「アルバム」から読み込んでください。", en: "Press and hold the QR code to save it, then in WeChat open Scan and choose it from your photos." },
    lang,
  );
  const wechatOpen = tr({ ja: "WeChatを開く", en: "Open WeChat" }, lang);
  const items = [
    site.wechat && { href: site.wechat, label: "WeChat", icon: <WeChatIcon />, qr: "/images/contact/wechat-qr.png", phoneQr: true },
    site.line && { href: site.line, label: "LINE", icon: <LineIcon />, qr: "/images/contact/line-qr.png" },
    site.whatsapp && { href: site.whatsapp, label: "WhatsApp", icon: <WhatsAppIcon /> },
    { href: site.instagram, label: "Instagram", icon: <InstagramIcon /> },
    { href: `mailto:${site.email}`, label: tr({ ja: "メール", en: "Email" }, lang), icon: <MailIcon />, mail: true },
  ].filter(Boolean) as { href: string; label: string; icon: React.ReactNode; app?: string; qr?: string; mail?: boolean; phoneQr?: boolean }[];
  return (
    <nav
      aria-label={tr({ ja: "お問い合わせ", en: "Contact" }, lang)}
      className={
        inline
          ? "flex flex-wrap gap-3"
          : "fixed bottom-20 right-3 z-[45] flex flex-col gap-2.5 md:bottom-auto md:right-4 md:top-1/2 md:-translate-y-1/2"
      }
    >
      {items.map((i) => (
        <a
          key={i.label}
          href={i.href}
          target="_blank"
          rel="noopener noreferrer"
          data-qr={i.qr}
          data-qr-name={i.qr ? i.label : undefined}
          data-qr-scan={i.qr ? scan : undefined}
          data-qr-phone={i.phoneQr ? wechatSteps : undefined}
          data-qr-open={i.phoneQr ? "weixin://" : undefined}
          data-qr-open-label={i.phoneQr ? wechatOpen : undefined}
          className={btn}
          aria-label={i.label}
          title={i.label}
        >
          {i.icon}
        </a>
      ))}
    </nav>
  );
}
