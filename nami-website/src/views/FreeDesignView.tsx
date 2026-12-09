import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { Notes, Section, Steps } from "@/components/blocks";
import { PageTop } from "@/components/more";
import { site } from "@/data/site";
import { localHref, type Lang } from "@/lib/lang";
import { tr } from "@/lib/tr";

/*
 * Free design offer (10 homes and workplaces in Sydney).
 * The "Apply" buttons open the Google Form. /js/nami.js adds where the visitor
 * came from (the QR code or link's utm_source / utm_content) to the form's
 * "Where did you hear about NAMI?" answer, so each response in the sheet
 * shows its entry point.
 */

/** The application Google Form. Its address is on printed flyers: never change the form itself. */
export const applyForm = {
  url: "https://docs.google.com/forms/d/e/1FAIpQLSfLiB77PlbyEcLeFKjqI4LZnaBKxnl810lzG8sEOXcsO-Q7hw/viewform",
  /** "Where did you hear about NAMI?" (its "Other" box takes the source code) */
  sourceEntry: "20157931",
};

/** The form link with a source filled in. nami.js replaces "website" with the visitor's source. */
export const applyHref = (source = "website") =>
  `${applyForm.url}?usp=pp_url&entry.${applyForm.sourceEntry}=__other_option__&entry.${applyForm.sourceEntry}.other_option_response=${encodeURIComponent(source)}`;

export function freeDesignMetadata(lang: Lang): Metadata {
  return {
    title: tr({ ja: "無料デザイン(シドニー10軒限定)", en: "Free Interior Design for 10 Sydney Homes & Workplaces" }, lang),
    description:
      lang === "ja"
        ? "開業記念として、シドニーの住まいとお店・オフィス10軒のインテリアデザインを無料でお引き受けします。持ち家の方、購入・新築予定の方、地域のお店や会社が対象です。"
        : "To celebrate our launch, NAMI is offering free interior design to 10 Sydney homes and workplaces: for homeowners, people planning to buy or build, and local businesses.",
    alternates: {
      canonical: localHref(lang, "/free-design"),
      languages: { "en-AU": "/free-design", ja: "/ja/free-design", "zh-Hans": "/zh/free-design", "x-default": "/free-design" },
    },
  };
}

function ApplyButton({ lang, light = false }: { lang: Lang; light?: boolean }) {
  return (
    <a
      href={applyHref()}
      data-form-link
      target="_blank"
      rel="noopener"
      className={`label inline-flex items-center gap-2 px-7 py-4 transition-colors ${
        light ? "border border-paper/70 hover:bg-paper hover:text-navy" : "bg-navy text-paper hover:bg-deep"
      }`}
    >
      {tr({ ja: "無料デザインに応募する", en: "Apply for free design" }, lang)} <span aria-hidden>→</span>
    </a>
  );
}

export function FreeDesignView({ lang }: { lang: Lang }) {
  const included = [
    { title: { en: "Design consultation", ja: "デザインのご相談" }, line: { en: "In person in Sydney or by video call, in English or Japanese.", ja: "シドニーで対面、またはビデオ通話で。日本語でも英語でも。" } },
    { title: { en: "Concept & mood board", ja: "コンセプトとムードボード" }, line: { en: "The direction for your space: colours, materials, furniture and light.", ja: "色、素材、家具、光。空間の方向性を一枚にまとめます。" } },
    { title: { en: "Up to 2 rounds of changes", ja: "修正は2回まで" }, line: { en: "We refine the design with you until it feels right.", ja: "しっくりくるまで、一緒に整えます。" } },
    { title: { en: "Help finding a builder", ja: "施工会社のご紹介" }, line: { en: "We can introduce a licensed builder when you're ready.", ja: "工事に進むときは、ライセンスを持つ施工会社をご紹介します。" } },
  ];
  const who = [
    { title: { en: "Homeowners", ja: "持ち家の方" }, line: { en: "A house, apartment or townhouse you own: new build, renovation, one room or the garden.", ja: "一戸建て・アパート・タウンハウス。新築、リノベーション、一部屋だけ、お庭も。" } },
    { title: { en: "Buying or building", ja: "購入・新築予定の方" }, line: { en: "Planning before you buy or build saves money and regrets later.", ja: "買う前・建てる前に考えておくと、あとの費用と後悔が減ります。" } },
    { title: { en: "Local businesses", ja: "地域のお店・会社" }, line: { en: "Offices, clinics, shops, cafés and restaurants.", ja: "オフィス、クリニック、お店、カフェ・レストラン。" } },
  ];
  const steps = [
    { title: { en: "Apply online", ja: "フォームから応募" }, line: { en: "About 3 minutes. Tell us about your space.", ja: "3分ほど。空間について教えてください。" } },
    { title: { en: "We get in touch", ja: "NAMIからご連絡" }, line: { en: "Within 2 business days, by email or WhatsApp.", ja: "2営業日以内に、メールかWhatsAppで。" } },
    { title: { en: "Consultation", ja: "ご相談" }, line: { en: "We visit or meet online and listen.", ja: "伺うか、オンラインでお話を聞きます。" } },
    { title: { en: "Your design", ja: "デザインのお渡し" }, line: { en: "Concept and mood board, with up to 2 rounds of changes.", ja: "コンセプトとムードボード。修正は2回まで。" } },
  ];
  return (
    <>
      <PageTop
        id="free-design-h"
        kicker={tr({ ja: "開業記念・10軒限定", en: "LAUNCH OFFER · 10 PLACES" }, lang)}
        title={{ en: "Free interior design\nfor 10 Sydney spaces.", ja: "シドニーの10軒に、\nインテリアデザインを無料で。" }}
        lead={{
          en: "To celebrate our launch, we're designing 10 Sydney homes and workplaces for free. Calm, natural spaces from a designer from Japan.",
          ja: "開業を記念して、シドニーの住まいとお店・オフィス10軒のデザインを無料でお引き受けします。日本出身のデザイナーが、落ち着いた自然な空間をご提案します。",
        }}
      >
        <div className="mt-8">
          <ApplyButton lang={lang} />
        </div>
      </PageTop>
      <Section id="included" kicker="WHAT'S INCLUDED" title={{ en: "What's included.", ja: "無料でお手伝いすること。" }}>
        <Notes items={included} />
        <p className="mt-5 text-[0.9375rem] leading-relaxed text-navy/70">
          {tr(
            {
              en: "Design only: construction, materials and furniture are not included. If all 10 places go, we'll offer you a discount instead.",
              ja: "デザインのみです。工事・材料・家具の費用は含まれません。10軒が埋まったあとの応募には、割引をご案内します。",
            },
            lang,
          )}
        </p>
      </Section>
      <Section id="who" kicker="WHO IT'S FOR" title={{ en: "Who it's for.", ja: "対象の方。" }}>
        <Notes items={who} />
      </Section>
      <Section id="how" kicker="HOW IT WORKS" title={{ en: "How it works.", ja: "流れ。" }}>
        <Steps items={steps} />
      </Section>
      <section className="bg-navy text-paper">
        <Container className="py-16 text-center md:py-20">
          <h2 className="title !text-paper text-[2rem] md:text-[2.4rem]">
            {tr({ ja: "10軒が埋まる前に。", en: "Apply before the 10 places go." }, lang)}
          </h2>
          <p className="jp-body mx-auto mt-4 mb-8 max-w-2xl text-[1.0625rem] text-paper/80">
            {tr({ ja: "質問だけでも大丈夫です。", en: "Questions are welcome too." }, lang)}{" "}
            <a href={`mailto:${site.email}`} className="underline">{site.email}</a> · <a href={site.whatsapp} className="underline">WhatsApp {site.phone}</a>
          </p>
          <ApplyButton lang={lang} light />
        </Container>
      </section>
    </>
  );
}
