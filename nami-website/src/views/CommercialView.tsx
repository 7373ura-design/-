import type { Metadata } from "next";
import { CtaBand, FaqList, Finder, ImageStrip, OverlayHero, Section, Notes, Steps, StoryCard, faqLd } from "@/components/blocks";
import { getBrandSite } from "@/data/sites";
import { brands } from "@/data/brands";
import { guides } from "@/data/guides";
import { LinkList } from "@/components/more";
import { OtherBusinesses } from "@/views/BrandParts";
import { JsonLd, breadcrumbLd, serviceLd } from "@/components/JsonLd";
import { commercialFaq, commercialHero, commercialSteps, freeProposal, partnerHelp, sectors, staffBenefit } from "@/data/commercial";
import Image from "next/image";
import { Container } from "@/components/ui";
import { T } from "@/lib/i18n";
import { concepts, meaningSteps } from "@/data/concepts";
import type { Faq } from "@/data/faq";
import { alternates } from "@/lib/meta";
import { localHref, type Lang } from "@/lib/lang";
import { KindWords, ServiceCards } from "@/components/more";
import { afterCareWorks, kindWords } from "@/data/nami";
import { commercialServicesList } from "@/data/services";
import { tr } from "@/lib/tr";

export function commercialMetadata(lang: Lang): Metadata {
  return lang === "ja"
    ? {
        title: "NAMI Works｜オフィス・店舗のインテリアデザイン シドニー",
        description:
          "シドニー拠点のNAMIによる、オフィス・クリニック・お店・カフェのジャパンディデザイン。3Dパースと概算予算までのデザイン提案は無料。施工会社はパートナーのジャパンホームズを通して手配します。",
        alternates: alternates(lang, "/nami-works"),
      }
    : {
        title: "NAMI Works | Office & Shop Interior Design in Sydney",
        description:
          "Japandi interior design for offices, clinics, shops and cafés in Sydney. A free design proposal with 3D renders and a budget estimate; licensed builders arranged through our partner Japan Homes.",
        alternates: alternates(lang, "/nami-works"),
      };
}


/** Shops and offices: the free proposal, who it is for, process, staff benefit and FAQ. */
export function CommercialView({ lang }: { lang: Lang }) {
  const faq = commercialFaq.filter((f): f is Required<Faq> => !!f.a);
  const site = getBrandSite("nami-works")!;
  const brand = brands.find((b) => b.slug === "nami-works")!;
  const rel = guides.filter((g) => brand.guides.includes(g.slug));
  return (
    <>
      <JsonLd
        data={[
          serviceLd(lang, {
            path: "/nami-works",
            name: "NAMI Works",
            serviceType: "Commercial interior design",
            description: tr(commercialHero.body, lang),
            offers: freeProposal.map((s) => tr(s.title, lang)),
          }),
          faqLd(lang, faq),
          breadcrumbLd(lang, [{ name: "NAMI Works", path: "/nami-works" }]),
        ]}
      />
      <OverlayHero
        id="commercial-h"
        eyebrow={{ en: "NAMI Works · Shops & Offices · Sydney", ja: "NAMI Works · お店・オフィス · シドニー" }}
        title={{ en: "Interior design\nfor offices and shops.", ja: "お店とオフィスの\nインテリアデザイン。" }}
        body={commercialHero.body}
        image={{ src: "/images/concepts/sunrise-and-waves/01-lounge.jpg", alt: "Sunrise & Waves, a Japanese massage studio concept by NAMI: lounge with timber slats and seigaiha fabric across the ceiling", position: "50% 55%" }}
        links={[
          { href: "#find", label: { en: "Find what you need", ja: "お悩みから探す" } },
          { href: "#free-proposal", label: { en: "Free proposal for 10 businesses", ja: "10社限定の無料提案" } },
          { href: localHref(lang, "/book"), label: { en: "Ask for a free proposal", ja: "無料提案を相談する" } },
        ]}
        caption="SUNRISE & WAVES · CONCEPT DESIGN"
      />

      <Section id="find" kicker="START HERE" title={{ en: "What does your\nbusiness need?", ja: "どんなことで\nお困りですか?" }} intro={{ en: "Choose the one closest to you. Each link goes to the page that answers it.", ja: "近いものを選んでください。それぞれ、答えが書いてあるページにつながっています。" }}>
        <Finder lang={lang} items={site.finder} />
      </Section>

      <Section
        id="concepts"
        kicker="CONCEPT PROJECTS"
        title={{ en: "We start\nwith the meaning.", ja: "デザインは、\n「意味」から。" }}
        intro={{
          en: "Before any furniture or colour, we dig into who you are: your story, what you value and how your customers should feel. Then we find a Japanese idea that says the same thing, and turn it into space.",
          ja: "家具や色を決める前に、まず会社やお店のことを深く知ることから始めます。歩んできた道、大切にしていること、お客様にどう感じてほしいか。そして同じ思いを伝える日本の考え方を見つけ、空間にします。",
        }}
        wide
      >
        <div className="mx-auto mb-14 max-w-3xl">
          <Steps items={meaningSteps} />
          <p className="mt-6 text-[0.875rem] leading-relaxed text-navy/60">
            <T ja="コンセプトデザインは、実際の施工例ではありません。画像は、NAMIのデザインをもとに3DパースやAIで作成したイメージです。" en="Concept designs are not completed projects. The images are 3D renders and AI-made visuals based on NAMI's designs." />
          </p>
        </div>
        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
          {concepts.map((c, i) => (
            <StoryCard
              key={c.slug}
              href={localHref(lang, `/commercial/concepts/${c.slug}`)}
              no={String(i + 1).padStart(2, "0")}
              title={{ en: c.title, ja: c.title }}
              copy={c.lead}
              meta={{ en: `${c.kind.en} · Read the story`, ja: `${c.kind.ja} · 物語を読む` }}
              cover={c.cover}
              strip={c.rooms.slice(1).map((r) => r.src).filter((x): x is string => !!x)}
            />
          ))}
        </div>
      </Section>

      <Section
        id="free-proposal"
        kicker="TO CELEBRATE NAMI'S LAUNCH"
        title={{ en: "A free design proposal\nfor 10 businesses.", ja: "10社限定、\nデザイン提案を無料で。" }}
        intro={{
          en: "To celebrate our opening, we're offering a free design proposal to only 10 shops and offices. Most studios stop at a consultation and a floor plan. Ours goes all the way to 3D renders, a furniture list and builder quotes, free when the build is arranged through NAMI and Japan Homes.",
          ja: "オープンを記念して、お店・オフィス10社限定で、デザインの提案を無料でお引き受けします。多くの会社は、無料の範囲が相談と間取り図まで。NAMIは3Dパース、家具リスト、施工会社の見積もりまで無料でご提案します(NAMIとジャパンホームズを通して施工会社を手配する場合)。",
        }}
      >
        <Notes items={freeProposal} />
        <p className="mt-6 text-[1.0625rem]">
          <T ja="詳しくは、お気軽にお問い合わせください。" en="Want the details? Just get in touch." />
        </p>
      </Section>

      <Section
        id="partners"
        kicker="LIKE IT, BUT..."
        title={{ en: "We'll help you\nget it built.", ja: "「いいね、でも…」を、\nなくします。" }}
        intro={{
          en: "NAMI's work is design. When a design feels right but something holds you back, our partners take care of it, so nothing stops you from moving ahead.",
          ja: "NAMIの本業はデザインです。デザインは気に入ったのに「でも…」と止まってしまうところは、パートナーが解決します。やりたいのに進められない、をなくします。",
        }}
      >
        <Notes items={partnerHelp} />
      </Section>

      <Section id="services" kicker="NAMI WORKS" title={{ en: "Offices, clinics,\nshops and cafés.", ja: "オフィス、クリニック、\nお店、カフェ。" }} intro={{ en: "NAMI Works is our brand for shops and offices. Choose a service to see what's included and example ideas.", ja: "NAMI Worksは、お店とオフィスのためのブランドです。サービスを選ぶと、内容とアイデアの例をご覧いただけます。" }} wide>
        <ServiceCards lang={lang} items={commercialServicesList} />
      </Section>

      <Section id="aftercare" kicker="AFTER THE DESIGN" title={afterCareWorks.title} intro={afterCareWorks.body}>
        <Notes items={afterCareWorks.points} />
        <ImageStrip
          lang={lang}
          items={[
            { src: "/images/stock/storage.jpg", alt: "Image: a tidy timber kitchen drawer with cutlery in its place" },
            { src: "/images/stock/restaurant.jpg", alt: "Image: a Japanese restaurant counter with the chef at work" },
          ]}
        />
      </Section>
      <Section id="kind-words" kicker="KIND WORDS" title={{ en: "Kind words.", ja: "お客様の声。" }} wide>
        <KindWords items={kindWords.filter((k) => k.group === "commercial")} />
      </Section>

      <Section id="process" kicker="HOW IT WORKS" title={{ en: "Designed by NAMI.\nBuilders arranged for you.", ja: "デザインはNAMI、\n施工会社も手配。" }}>
        <ImageStrip lang={lang} items={[{ src: "/images/stock/materials.jpg", alt: "Image: timber panels laid in a geometric pattern" }]} />
        <Steps items={commercialSteps} />
      </Section>

      <Section id="staff-benefit" kicker="STAFF BENEFIT" title={staffBenefit.title} intro={staffBenefit.body} />

      <Section id="faq" kicker="FAQ" title={{ en: "Questions,\nanswered.", ja: "よくあるご質問。" }} wide>
        <FaqList lang={lang} groups={[{ items: faq }]} />
      </Section>

      <Section id="guides" kicker="GUIDES" title={{ en: "Helpful guides.", ja: "お役立ちガイド。" }}>
        <div className="mt-8">
          <LinkList items={rel.map((g) => ({ href: localHref(lang, `/guides/${g.slug}`), label: tr(g.title, lang) }))} />
        </div>
      </Section>

      <OtherBusinesses lang={lang} current="nami-works" />

      <CtaBand
        lang={lang}
        title={{ en: "Ask for a free design proposal", ja: "無料のデザイン提案を相談する" }}
        line={{ en: "Tell us about your office or shop. English or Japanese.", ja: "オフィスやお店のことをお聞かせください。日本語でも英語でも。" }}
      />
    </>
  );
}
