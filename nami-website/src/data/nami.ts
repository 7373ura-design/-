import type { Bi } from "@/lib/i18n";

/**
 * Who NAMI is, from the three pinned Instagram posts in Canva:
 * ① "Why choose NAMI?" and ② "How we work." (new versions, 30 Nov 2026), plus the earlier "What we believe."
 * Keep the wording in step with those posts.
 */

type Point = { title: Bi; line: Bi };

/** ① Why choose NAMI? */
export const whyChoose: { title: Bi; body: Bi }[] = [
  {
    title: { en: "Too young to know enough? Not a chance.", ja: "若いから、知識が足りない? そんなことはありません。" },
    body: { en: "Yes, I'm 23, and I can't match a long career yet. So I've closed the gap with hard work: not just instinct, but knowledge backed by qualifications in real estate in Japan and NSW, interior design, Japanese gardens and architecture. And fresh eyes, free of assumptions, on your home.", ja: "はい、私は23歳です。長いキャリアには、まだかないません。だから、その差を努力で埋めてきました。感覚だけでなく、日本とNSW州の不動産、インテリアデザイン、日本庭園、建築の資格に裏づけられた知識。そして思い込みのない新しい目で、あなたの家を見ます。" },
  },
  {
    title: { en: "Supported by Japan Homes.", ja: "ジャパンホームズのサポート。" },
    body: { en: "For over 20 years, Japan Homes has built homes across Australia and New Zealand. They have worked with investors on more than 300 investments, alongside trusted builders, quality materials and skilled trades. And they support me as mentors. That's why, at 23, I already have a wide network, and real knowledge and experience.", ja: "ジャパンホームズは20年以上、オーストラリアとニュージーランドで家づくりをしてきました。信頼できる施工会社、質の高い素材、腕のいい職人とともに、投資家と300件以上の投資に関わってきました。そして、私のメンターとして支えてくれています。だから23歳の今、すでに広いつながりと、本物の知識と経験があります。" },
  },
  {
    title: { en: "Style, economics, integrity.", ja: "スタイル、経済性、誠実さ。" },
    body: { en: "Style alone doesn't add value. Numbers alone don't make a home people choose. Style: spaces people want to live in, rent and buy. Economics: spend where it adds value, save where it doesn't. Integrity: share the good and the bad, honestly. These three are the core of NAMI.", ja: "スタイルだけでは、価値は上がりません。数字だけでは、選ばれる家になりません。スタイル：住みたい、借りたい、買いたいと思われる空間を。経済性：価値が上がるところにお金をかけ、そうでないところは抑える。誠実さ：良いことも悪いことも、正直に伝える。この3つが、NAMIの軸です。" },
  },
  {
    title: { en: "What NAMI can do.", ja: "NAMIにできること。" },
    body: { en: "With real estate knowledge, I design with your home's value in mind. Connected with builders, brokers, agents and trades, I can plan from design to build, and for life after you move in. From property due diligence to design and construction management, always with property value in mind. For homeowners and investors alike.", ja: "不動産の知識をもとに、住まいの価値まで考えてデザインします。施工会社、ブローカー、不動産会社、職人とつながっているので、デザインから工事、住み始めてからの暮らしまで計画できます。物件の調査からデザイン、工事の管理まで、いつも住まいの価値を考えて。住む方にも、投資する方にも。" },
  },
];

/** ② What we believe. */
export const beliefs: { key: string; title: Bi; body: Bi; points?: Point[]; note?: Bi }[] = [
  {
    key: "more-than-a-look",
    title: { en: "Beautiful isn't enough.", ja: "美しいだけでは、足りない。" },
    body: {
      en: "Japanese design is often loved for how it looks. In Japan, it was simply how people lived: calm, practical and made to last. We design for how your home works every day, not only how it looks.",
      ja: "日本のデザインは、見た目で愛されることが多いです。でも日本では、それはただの暮らし方でした。落ち着いていて、実用的で、長く使えるもの。私たちは、見た目だけでなく、毎日の家の使いやすさをデザインします。",
    },
  },
  {
    key: "everyday-worries",
    title: { en: "Everyday worries, made lighter.", ja: "毎日の悩みを、軽く。" },
    body: { en: "Small worries add up. We start there.", ja: "小さな悩みは、積み重なります。私たちは、そこから始めます。" },
    points: [
      { title: { en: "Not enough storage?", ja: "収納が足りない?" }, line: { en: "A place for everything, so rooms stay clear.", ja: "すべてに居場所をつくり、部屋をすっきりと。" } },
      { title: { en: "Too dark, or too hot?", ja: "暗すぎる、暑すぎる?" }, line: { en: "Light and shade, planned for the Australian sun.", ja: "オーストラリアの日差しに合わせて、光と影を計画します。" } },
      { title: { en: "Hard to keep tidy?", ja: "片付けにくい?" }, line: { en: "Fewer things and easy-care surfaces.", ja: "物を減らし、手入れのしやすい素材に。" } },
      { title: { en: "Too many choices?", ja: "選択肢が多すぎる?" }, line: { en: "A few materials that work together.", ja: "相性のいい、少しの素材に絞ります。" } },
    ],
  },
  {
    key: "made-to-last",
    title: { en: "Made to last.", ja: "長く使えるものを。" },
    body: {
      en: "Fewer things, and better ones. Natural materials like timber and stone look better with time, and can be repaired instead of replaced. Less waste, and a home that keeps its quality.",
      ja: "少なく、良いものを。木や石などの自然素材は年月とともに味わいが増し、取り替えずに直して使えます。ごみが減り、家の質も保たれます。",
    },
  },
  {
    key: "property-value",
    title: { en: "With property value in mind.", ja: "住まいの価値まで考えて。" },
    body: {
      en: "Whether you stay for decades or sell in a few years, we focus on the places buyers notice.",
      ja: "何十年も住み続ける方にも、数年後に売る方にも。買い手が目を留める場所に力を入れます。",
    },
    points: [
      { title: { en: "Kitchens and bathrooms", ja: "キッチンと浴室" }, line: { en: "The rooms buyers look at most closely.", ja: "買い手が最もよく見る場所。" } },
      { title: { en: "Light and flow", ja: "光と動線" }, line: { en: "Brighter rooms that feel larger.", ja: "明るく、広く感じる部屋に。" } },
      { title: { en: "Built-in storage", ja: "造り付けの収納" }, line: { en: "Calm rooms, always in demand.", ja: "すっきりした部屋は、いつも求められます。" } },
    ],
    note: { en: "General design advice, not a valuation.", ja: "一般的なデザインのアドバイスであり、査定ではありません。" },
  },
  {
    key: "any-style",
    title: { en: "Any style you love.", ja: "お好きなスタイルで。" },
    body: {
      en: "Japandi, modern or something in between. You don't need to love Japanese style to work with us. We start with how you live and what you like, and design around that.",
      ja: "ジャパンディでも、モダンでも、その間でも。和風が好きでなくても大丈夫です。暮らし方とお好みから始めて、それに合わせてデザインします。",
    },
  },
];

/** ③ How we work: wherever you are, worry → how we help. */
export const journey: { key: string; title: Bi; intro?: Bi; items: { worry: Bi; help: Bi }[] }[] = [
  {
    key: "before-you-buy",
    title: { en: "Before you buy", ja: "家を買う前" },
    intro: { en: "I look at every property with you through both a real estate and a design lens. Buy with the finished home in mind.", ja: "不動産とデザインの両方の目で、一緒に物件を見ます。完成した家を思い描いてから買いましょう。" },
    items: [
      { worry: { en: "Isn't building or buying a home expensive?", ja: "家を建てる・買うのは高い?" }, help: { en: "There are more ways to save than you might expect. With trusted brokers and agents, we work out how to bring the cost down.", ja: "思っているより、節約できる方法はあります。信頼できるブローカーや不動産会社と一緒に、費用を下げる方法を考えます。" } },
      { worry: { en: "Where do I start looking?", ja: "どこから探せばいい?" }, help: { en: "We introduce a trusted real estate agent.", ja: "信頼できる不動産会社をご紹介します。" } },
      { worry: { en: "It's affordable, but its conditions don't look great.", ja: "手が届く価格。でも条件がよくない。" }, help: { en: "There's room to change it. With NAMI, it can even become a plus.", ja: "変えられる余地があります。NAMIと一緒なら、プラスにさえできます。" } },
    ],
  },
  {
    key: "just-bought",
    title: { en: "Just bought", ja: "買ったばかり" },
    intro: { en: "You have the keys. Now let's work out what this home could become. A clear plan before any work begins.", ja: "鍵を手にしたら、この家がどんな家になれるかを一緒に考えましょう。工事の前に、はっきりした計画を。" },
    items: [
      { worry: { en: "What does our ideal home look like?", ja: "理想の家って、どんな家?" }, help: { en: "With knowledge of both real estate and architecture, we turn your ideal into a real plan.", ja: "不動産と建築の両方の知識で、理想を実際のプランにします。" } },
      { worry: { en: "Renovate all at once, or in stages?", ja: "一度に直す?少しずつ?" }, help: { en: "We decide together.", ja: "一緒に決めます。" } },
      { worry: { en: "Will our furniture fit?", ja: "今の家具は合う?" }, help: { en: "We design around what you have.", ja: "今お持ちのものに合わせてデザインします。" } },
    ],
  },
  {
    key: "budget",
    title: { en: "Budget", ja: "予算" },
    intro: { en: "Good design shouldn't mean an endless bill. I plan the numbers with you. Every dollar has a reason.", ja: "いいデザインに、終わりのない請求は似合いません。数字も一緒に計画します。1ドルにも理由がある使い方を。" },
    items: [
      { worry: { en: "Isn't design expensive?", ja: "デザインって高いのでは?" }, help: { en: "Because we handle everything from design to arranging builders, we plan your budget from the design stage. You can start with just one room.", ja: "デザインから施工会社の手配までまとめて行うので、デザインの段階から予算を計画できます。1部屋からでも始められます。" } },
      { worry: { en: "Where should we spend?", ja: "どこにお金をかけるべき?" }, help: { en: "With a real estate eye: spend where it adds value, save where it doesn't.", ja: "不動産の目で見て、価値が上がるところにかけ、そうでないところは抑えます。" } },
      { worry: { en: "Are there rebates?", ja: "補助金はある?" }, help: { en: "We look for rebates you may be eligible for, together.", ja: "使えそうな補助金を、一緒に探します。" } },
    ],
  },
  {
    key: "design",
    title: { en: "Design", ja: "デザイン" },
    intro: { en: "You see your home before it's built, so every choice is made with confidence. See it, feel it, then build it.", ja: "工事の前に家を見られるので、どの選択も自信を持って決められます。見て、感じて、それから建てる。" },
    items: [
      { worry: { en: "I can't picture it.", ja: "完成が想像できない。" }, help: { en: "Mood boards show the feel. 3D shows the finished room. You see it before anything is built.", ja: "ムードボードで雰囲気を、3Dで完成した部屋を。工事の前に見られます。" } },
      { worry: { en: "Will it turn out as I imagined?", ja: "思っていた通りになる?" }, help: { en: "No \"this isn't what I imagined\" after it's built. From visiting the site and planning the layout to choosing materials, we do it together.", ja: "できてから「思っていたのと違う」とならないように。現地の確認、レイアウト、素材選びまで、一緒に進めます。" } },
      { worry: { en: "Too many choices.", ja: "選択肢が多すぎる。" }, help: { en: "A few materials that work together.", ja: "相性のいい、少しの素材に絞ります。" } },
    ],
  },
  {
    key: "build",
    title: { en: "Build", ja: "工事" },
    intro: { en: "Once the design is set, I stay with you through the hardest part. You live your life. I coordinate.", ja: "デザインが決まったら、いちばん大変なところも一緒にいます。あなたはいつもの暮らしを。調整は私が。" },
    items: [
      { worry: { en: "Who will build it?", ja: "誰が工事するの?" }, help: { en: "We find trusted, licensed builders. You don't need to run around.", ja: "信頼できる、ライセンスを持つ施工会社を探します。あちこち探し回る必要はありません。" } },
      { worry: { en: "Are the quotes fair?", ja: "見積もりは適正?" }, help: { en: "We arrange quotes and compare them.", ja: "見積もりを手配して、比べます。" } },
      { worry: { en: "Will it match the design?", ja: "デザイン通りになる?" }, help: { en: "We carry the design to the site, and stay with you until the build begins.", ja: "デザインを現場まで届け、工事が始まるまで一緒にいます。" } },
    ],
  },
  {
    key: "moving-day",
    title: { en: "Moving day", ja: "引っ越し" },
    intro: { en: "Leave the things around your home to me, too. I arrange trusted professionals for you.", ja: "家のまわりのことも、任せてください。信頼できるプロを手配します。" },
    items: [
      { worry: { en: "Moving day feels overwhelming.", ja: "引っ越しが大変。" }, help: { en: "We arrange trusted removalists.", ja: "信頼できる引っ越し業者を手配します。" } },
      { worry: { en: "No time to keep the house clean.", ja: "掃除の時間がない。" }, help: { en: "We arrange trusted, regular house cleaning.", ja: "信頼できる、定期的なハウスクリーニングを手配します。" } },
      { worry: { en: "The new place needs a clean before we move in.", ja: "入居前に掃除をしておきたい。" }, help: { en: "Cleaning before and after your move, arranged.", ja: "引っ越し前後のクリーニングを手配します。" } },
    ],
  },
  {
    key: "after-you-move-in",
    title: { en: "After you move in", ja: "住み始めてから" },
    intro: { en: "A home keeps changing with the people in it. I'm still here when it does. Support doesn't end at handover.", ja: "家は、住む人とともに変わり続けます。そのときも、私はここにいます。お手伝いは引き渡しで終わりません。" },
    items: [
      { worry: { en: "It doesn't feel finished.", ja: "なんだか完成した感じがしない。" }, help: { en: "Small decor, small furniture, even one storage piece can change a room completely.", ja: "小さな雑貨や家具、収納ひとつでも、部屋はがらりと変わります。" } },
      { worry: { en: "Each room feels different.", ja: "部屋ごとにバラバラ。" }, help: { en: "We tie the rooms together with colour and materials.", ja: "色と素材で、部屋どうしをつなげます。" } },
      { worry: { en: "Not enough storage.", ja: "収納が足りない。" }, help: { en: "Storage ideas that fit your life.", ja: "暮らしに合う収納のアイデアを。" } },
      { worry: { en: "We don't know what tableware or small things to buy.", ja: "器や小物まで手が回らない。" }, help: { en: "We help you choose them, so everything feels like one home.", ja: "家全体がまとまるように、一緒に選びます。" } },
    ],
  },
];

/** ③ Kind words. Initials and place only, as in the post. */
export const kindWords: { quote: Bi; who: string; place: Bi; group: "homes" | "commercial" }[] = [
  {
    group: "commercial",
    who: "G.B.",
    place: { en: "Sydney", ja: "シドニー" },
    quote: {
      en: "Even before signing the lease, she quickly put together a design that helped me picture the space and make my decision. Seeing it, I decided to go ahead with my business.",
      ja: "賃貸契約にサインする前から、すぐにデザインをまとめてくれて、空間を想像して決断することができました。それを見て、事業を進めることに決めました。",
    },
  },
  {
    group: "commercial",
    who: "J.M.",
    place: { en: "New Zealand", ja: "ニュージーランド" },
    quote: {
      en: "She even thought about how customers would move through the shop. I can't wait to open the doors.",
      ja: "お客様がお店の中をどう動くかまで考えてくれました。オープンが待ちきれません。",
    },
  },
  {
    group: "commercial",
    who: "Business owner",
    place: { en: "New Zealand", ja: "ニュージーランド" },
    quote: { en: "Thanks to you, I'm excited to keep growing my business.", ja: "おかげで、これからもっと事業を育てていくのが楽しみです。" },
  },
  {
    group: "homes",
    who: "E.B.",
    place: { en: "Sydney", ja: "シドニー" },
    quote: {
      en: "She understood our ideas better than we did, and I could talk to her about anything, even small worries. She was upfront about all the costs from the very start. It was the best.",
      ja: "私たち以上に私たちの考えを理解してくれて、小さな悩みまで何でも話せました。最初から費用のことをすべて正直に話してくれました。最高でした。",
    },
  },
  {
    group: "homes",
    who: "R.T.",
    place: { en: "Japan", ja: "日本" },
    quote: {
      en: "She turned my vague ideas into a real plan, while keeping the feel of the space we already had.",
      ja: "ぼんやりしたイメージを、今の空間の雰囲気を残しながら、本当のプランにしてくれました。",
    },
  },
  {
    group: "homes",
    who: "M.J.",
    place: { en: "Melbourne", ja: "メルボルン" },
    quote: {
      en: "She always replied quickly, kept our budget in mind at every step, and designed for our future, not just for now.",
      ja: "いつもすぐに返信をくれて、どの段階でも予算を気にかけてくれて、今だけでなく私たちの将来のためにデザインしてくれました。",
    },
  },
  {
    group: "homes",
    who: "D.W.",
    place: { en: "Melbourne", ja: "メルボルン" },
    quote: {
      en: "Not having to search for anyone myself made everything so easy. I compared others, and she was the best.",
      ja: "自分で誰かを探さなくてよかったので、すべてがとても楽でした。ほかとも比べましたが、彼女が一番でした。",
    },
  },
  {
    group: "homes",
    who: "A.B.",
    place: { en: "Sydney", ja: "シドニー" },
    quote: {
      en: "She helped us spend where it really mattered. That was such a help.",
      ja: "本当に大事なところにお金をかけられるよう手伝ってくれました。とても助かりました。",
    },
  },
  {
    group: "homes",
    who: "S.T.",
    place: { en: "Sydney", ja: "シドニー" },
    quote: {
      en: "She still checks in with us. It was the best decision we made for our home.",
      ja: "今でも様子を気にかけてくれます。家のために私たちがした、一番いい決断でした。",
    },
  },
];

/** The founder's story (no name or photo on the site, by choice). */
export const story: { title: Bi; body: Bi }[] = [
  {
    title: { en: "It started with my grandfather.", ja: "始まりは、祖父でした。" },
    body: { en: "While interning at a real estate agency, I believed a home's value was set by its conditions: the shape of the land, its size, its location. Value was decided from the start. But my grandfather, an architect, told me: \"With architecture, you can change that value.\" Everything I took for granted was turned upside down. What people value is different for everyone, and a home's value isn't set by its conditions alone. We can change it ourselves, as much as we want. That's when I chose architecture.", ja: "不動産会社でインターンをしていた頃、家の価値は条件で決まると思っていました。土地の形、広さ、場所。価値は最初から決まっている、と。でも建築家の祖父は言いました。「建築なら、その価値を変えられる」。当たり前だと思っていたことが、ひっくり返りました。人が何に価値を感じるかは、人それぞれです。家の価値は条件だけでは決まらず、自分たちの手でいくらでも変えられる。そのとき、建築の道を選びました。" },
  },
  {
    title: { en: "Design shouldn't stop at the drawing.", ja: "デザインは、図面で終わらない。" },
    body: {
      en: "Designers often design, and stop there. But clients still have to find a builder, manage a budget, live in the home and, one day, perhaps sell it. Meeting Japan Homes showed me how much better it is when design, building and the years after are thought through together. NAMI was started to do exactly that.",
      ja: "デザイナーは、デザインをしたらそこで終わることが多いです。でもお客様には、施工会社探し、予算の管理、そこでの暮らし、いつかの売却まで続きがあります。ジャパンホームズとの出会いで、デザインから家づくり、その後の年月までを一緒に考えることの大切さを知りました。NAMIは、それをするために始めました。",
    },
  },
  {
    title: { en: "Not a trend. Something worth keeping.", ja: "流行ではなく、残したいものを。" },
    body: {
      en: "Japanese design is popular around the world right now. But for me it isn't a trend: it's how I grew up. Taking off your shoes at the door, letting in soft morning light, keeping fewer, better things. As someone from Japan, I want to share what is genuinely good about it, in whatever style suits your home.",
      ja: "今、日本のデザインは世界中で人気です。でも私にとっては流行ではなく、育ってきた暮らしそのものです。玄関で靴を脱ぐこと、やわらかな朝の光を入れること、少なく良いものを大切にすること。日本人として、本当にいいと思うところを、あなたの家に合うスタイルで伝えたいと思っています。",
    },
  },
  {
    title: { en: "A new wave.", ja: "新しい波を。" },
    body: {
      en: "NAMI means \"wave\" in Japanese, and our name stands for Nest And Memories Inside. Like a wave, we want to bring something fresh to Australian homes, and to keep coming back, for as long as you live there.",
      ja: "NAMIは日本語の「波」。名前には Nest And Memories Inside(巣と記憶が、内に)という意味も込めています。波のように、オーストラリアの住まいに新しい風を届け、そこに暮らすかぎり何度でも戻ってくる存在でありたいと思っています。",
    },
  },
];

/** Qualifications, as in ① Why choose NAMI? (plus residential drafting). */
export const qualifications: Point[] = [
  { title: { en: "Licensed Real Estate Agent (Japan & NSW)", ja: "不動産の資格(日本・NSW州)" }, line: { en: "Design with your property's value in mind.", ja: "住まいの価値まで考えたデザインを。" } },
  { title: { en: "Interior Design & Property Styling", ja: "インテリアデザイン&プロパティスタイリング" }, line: { en: "Layouts, colours, materials and styling.", ja: "レイアウト、色、素材、スタイリング。" } },
  { title: { en: "Japanese Garden Design", ja: "日本庭園デザイン" }, line: { en: "How rooms meet light and the outdoors.", ja: "部屋と光、外とのつながりを。" } },
  { title: { en: "Japanese Architecture", ja: "日本建築" }, line: { en: "The University of Tokyo.", ja: "東京大学。" } },
  { title: { en: "Residential Drafting (Certificate IV)", ja: "住宅製図(Certificate IV)" }, line: { en: "Australian residential drafting.", ja: "オーストラリアの住宅製図。" } },
];

/** Numbers. DRAFT: Japan Homes figures to be confirmed with Japan Homes before launch. */
export const numbers: { value: string; label: Bi; note?: Bi }[] = [
  { value: "3", label: { en: "Countries we have worked in: Australia, New Zealand and Japan", ja: "対応してきた国:オーストラリア・ニュージーランド・日本" } },
  { value: "20+", label: { en: "Years Japan Homes has built homes across Australia and New Zealand", ja: "ジャパンホームズがオーストラリアとニュージーランドで家づくりをしてきた年数" } },
  { value: "300+", label: { en: "Investments Japan Homes has worked on with investors", ja: "ジャパンホームズが投資家と関わってきた投資の件数" } },
  { value: "1,000+", label: { en: "Clients served by our partner Japan Homes since 2008", ja: "パートナー、ジャパンホームズのお客様(2008年から)" } },
];

/** After the design: help that comes with every service, not a separate business. */
export const afterCare = {
  title: { en: "Even after\nyou move in.", ja: "住み始めてからも、\nずっと。" },
  body: {
    en: "Finding your builder is part of every project, and so is what comes after. Once you live in the home, small worries appear. We're still here to help, even with things that aren't strictly design.",
    ja: "施工会社探しはどのご依頼にも含まれています。そして、その先も。住み始めると、小さな困りごとが出てきます。デザインの分野ではないことも含めて、その後もお手伝いします。",
  },
  points: [
    { title: { en: "Storage", ja: "収納" }, line: { en: "Storage that fits your life, and help putting things away", ja: "暮らしに合う収納と、片付けのお手伝い" } },
    { title: { en: "Tableware and small things", ja: "器と小物" }, line: { en: "Plates, cups, linen and the little things you might not choose yourself", ja: "皿、カップ、リネンなど、自分ではなかなか選ばない小物まで" } },
    { title: { en: "Moving day", ja: "引っ越し" }, line: { en: "Trusted removalists, cleaning before and after your move, and help settling in", ja: "信頼できる引っ越し業者、引っ越し前後のクリーニング、住み始めのお手伝い" } },
    { title: { en: "Cleaning", ja: "クリーニング" }, line: { en: "Regular house cleaning by trusted professionals we arrange", ja: "信頼できるプロによる、定期的なハウスクリーニングの手配" } },
    { title: { en: "When life changes", ja: "暮らしが変わったら" }, line: { en: "Children grow and needs change: come back and talk to us any time", ja: "子どもの成長や暮らしの変化に合わせて、いつでもご相談を" } },
  ],
};

/** After the design, for shops and offices: same help, business version. */
export const afterCareWorks = {
  title: { en: "Even after\nyou open.", ja: "オープンしてからも、\nずっと。" },
  body: {
    en: "Opening day is not the end. Once you start working in the space, small problems appear. We're still here to help, even with things that aren't strictly design.",
    ja: "オープンして終わりではありません。実際に使い始めると、小さな困りごとが出てきます。デザインの分野ではないことも含めて、その後もお手伝いします。",
  },
  points: [
    { title: { en: "Storage", ja: "収納" }, line: { en: "Back-of-house, stock and document storage that keeps the space tidy", ja: "バックヤード、在庫、書類まで、すっきり保てる収納" } },
    { title: { en: "Tableware and small things", ja: "器と小物" }, line: { en: "Tableware for cafes and restaurants, display props, plants and the small things that finish a space", ja: "カフェや飲食店の器、ディスプレイの小物、グリーンなど、空間を仕上げる細かなものまで" } },
    { title: { en: "Moving and opening", ja: "移転・オープン準備" }, line: { en: "Planning where everything goes, arranging trusted movers and getting ready for opening day", ja: "何をどこに置くかの計画、信頼できる引っ越し業者の手配、オープン当日までの準備" } },
    { title: { en: "When business changes", ja: "事業が変わったら" }, line: { en: "More staff, a new menu or a seasonal refresh: come back and talk to us any time", ja: "スタッフが増えた、メニューが変わった、季節の模様替えなど、いつでもご相談を" } },
  ],
};
