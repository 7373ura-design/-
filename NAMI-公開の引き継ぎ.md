# NAMI ウェブサイト公開：引き継ぎメモ（2026年11月30日）

新しいワークスペース（Claude）へ：このメモの「やること」を上から順に進めてください。
ユーザーは日本語で、コードやITに詳しくありません。説明は短く、日本語で。

---

## いまの状態

- サイト本体：GitHub `7373ura-design/-` のブランチ `claude/nami-website-design-9k05kt`、フォルダ `nami-website/`（Next.js 16.4.6）
- 公開先：Netlify（無料プラン、アカウント名「STUDIO NAMI」）
  - サイト名：`studio-nami`
  - サイトID：`11379b93-fc66-4099-bf2d-a1367600feab`
  - 仮のアドレス：https://studio-nami.netlify.app （公開済み・全126ページ確認済み）
  - Netlify側には独自ドメイン `nami-studio.com.au` と `www.nami-studio.com.au` を登録済み
- ドメイン：`nami-studio.com.au`
  - 買った会社：**VentraIP**（https://vip.ventraip.com.au ）
  - DNSの管理：VentraIPの「DNS Hosting」（ネームサーバー ns1/ns2/ns3.nameserver.net.au）
  - メール：**Google Workspace**（MX = SMTP.GOOGLE.COM）。メールの設定は絶対に壊さないこと

---

## やること 1：VentraIPでDNSを設定する（ユーザーのブラウザで）

ユーザーにVentraIPへログインしてもらい、そのブラウザを操作して設定する。

1. https://vip.ventraip.com.au にログイン（ユーザー本人が行う）
2. 左メニュー「Domains」→ `nami-studio.com.au` の行の「**DNS**」ボタン
3. 「**DNS Hosting**」タブ（すでに選ばれている）の一覧で、次の3つを行う

| 操作 | Type | Hostname | Value | TTL |
|---|---|---|---|---|
| **追加** | A | （空欄。ドメイン本体） | `75.2.60.5` | 3600 |
| **削除** | A | www | `103.42.108.46`（古い設定） | — |
| **追加** | CNAME | `www` | `studio-nami.netlify.app` | 3600 |

- 追加：一番上の入力行に入れて右の「＋」
- 削除：その行の右端のゴミ箱
- **絶対に触らない**：MX（SMTP.GOOGLE.COM）、TXT（`google-site-verification=…`、`google-gws-recovery-domain-verification=…`、`v=spf1 …`）

### 任意（ユーザーがOKなら）：SPFの重複を直す
TXTにSPFが2つあり、メールが迷惑メールに入りやすい状態。次の **1つだけ** を削除する：
`v=spf1 a mx include:spf.email-hosting.net.au ~all`
（残す方：`v=spf1 include:_spf.google.com a mx include:spf.email-hosting.net.au ~all`）

---

## やること 2：反映を確認する

DNSは数分〜数時間で反映。確認方法：

- https://dns.google/resolve?name=nami-studio.com.au&type=A → `75.2.60.5` が出ればOK
- https://dns.google/resolve?name=www.nami-studio.com.au&type=CNAME → `studio-nami.netlify.app.` が出ればOK
- MXが `SMTP.GOOGLE.COM` のままか必ず確認
- https://nami-studio.com.au と https://www.nami-studio.com.au がNAMIのサイトを表示し、鍵マーク（https）が付くこと
  - Netlifyが証明書（Let's Encrypt）を自動で発行する。数分〜1時間かかることがある
  - 付かない場合：Netlify管理画面 → studio-nami → Domain management → HTTPS →「Verify DNS configuration」「Provision certificate」

---

## やること 3：サイトの中の住所をドメインに切り替える

リポジトリ直下の `netlify.toml`：

```
NEXT_PUBLIC_SITE_URL = "https://studio-nami.netlify.app"
```
を
```
NEXT_PUBLIC_SITE_URL = "https://nami-studio.com.au"
```
に変えて、公開し直す：

```
bash nami-website/scripts/deploy-netlify.sh "Use nami-studio.com.au"
```

- このスクリプトは、ページをファイルとして作り（`STATIC_EXPORT=1`）、`out/_redirects` と `out/_headers` を書いてから、Netlify CLI で `out/` を本番に出す
- Netlifyのアクセストークンが必要（環境変数 `NETLIFY_AUTH_TOKEN`）。前のワークスペースでは、プロキシが自動で付けていた。新しい環境ではユーザーにNetlifyの「User settings → Applications → Personal access tokens」で作ってもらい、**チャットに貼らせず**安全な方法で受け取ること
- プロキシ環境では `NODE_USE_ENV_PROXY=1` が必要だった（スクリプトに入っている）
- 変更はコミットして `claude/nami-website-design-9k05kt` にプッシュする
- 確認：https://nami-studio.com.au/ja のHTMLの `og:image` が `https://nami-studio.com.au/...` になっていること、`/sitemap.xml` のURLがドメインになっていること

---

## やること 4：ユーザーにスマホで試してもらう

本物のサイト（Claudeのアプリの中ではなく、SafariやChrome）で、右側のボタンを押してもらう：

- LINE → NAMI公式（@090uiqxw）の友だち追加画面が開く
- WhatsApp → 0406 880 243 とのトーク画面が開く
- メール → メールアプリが宛先 hello@nami-studio.com.au で開く
- WeChat → QRと読み込み方の説明が出る（WeChatはウェブからプロフィールを開けない仕様）
- Instagram → 開く

うまく動かないものがあれば、何が表示されたかを聞いて直す。

---

## 残っていること（ユーザーに確認）

1. **hello@nami-studio.com.au にテストメール**を送って届くか確認（この住所が本当に使われているかは未確認）
2. **WeChat ID**（英数字）を教えてもらえれば、「IDをコピーしてWeChatを開く」ボタンを足せる
3. **「Powered by Netlify」の表示**：無料プランで右下に出る。独自ドメインで消えるか確認。スマホではお問い合わせボタンを上にずらして重ならないようにしてある
4. NAMI Japan の写真（住宅街）を差し替えたい場合：ぱくたその写真 https://www.pakutaso.com/20261032282post-58720.html をユーザーにダウンロードして送ってもらう
5. 12月6日のイベント前に、スマホでサイト全体を一度見てもらう

---

## 参考：これまでに決まったこと（変えないこと）

- 4つの事業：NAMI Home（木の色）、NAMI Value（藍・投資家向けが一番）、NAMI Works（若竹色）、NAMI Japan（紅・最初の相談は無料）
- 施工会社の話で「ジャパンホームズを通して」とは書かない（「施工会社を手配」だけ）
- 写真に「イメージ」の札は付けない。AI画像は使わず本物の写真（檜風呂のみAI可）。段ボールの画像は使わない
- 湘南の家は載せない
