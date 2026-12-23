// Content for the generated pages (service pages, game pages, Yukizo, Kobe, glossary, FAQ hub), in Japanese and English.
// tools/pages.js turns this into static HTML at build time (/services/…, /games/…, and /en/… for English), plus a
// Markdown twin of every page for AI assistants, the sitemap, the Atom feed and the page list in llms.txt.
//
// Keep it true: only state facts the home page, /company or /record already state. Prices other than the
// 88,000円 LP plan are quoted per project, so never add one here.

import { GAMES } from './schema.js';

/** Last content update. Used as lastmod in the sitemap and "updated" in the feed. Bump it when you edit this file. */
export const UPDATED = '2026-12-23';

export const PROCESS = {
  ja: [
    ['ご相談', '「まだぼんやり」でも大丈夫。やりたいことをフォームかメールでお聞かせください。ご相談は無料です。'],
    ['ご提案・お見積もり', '内容・スケジュール・費用をわかりやすくご提示します。お見積もりも無料です。'],
    ['制作', '途中経過を共有しながら、一緒に仕上げていきます。'],
    ['納品・アフターフォロー', '納品後の修正や運用のご相談もお任せください。'],
  ],
  en: [
    ['Consultation', 'Even a rough idea is fine. Tell us what you would like by form or email. Consultation is free.'],
    ['Proposal & quote', 'A clear outline of scope, schedule and cost. Quotes are free too.'],
    ['Production', 'We share progress along the way and finish it together.'],
    ['Delivery & aftercare', 'We are here for tweaks and support after delivery.'],
  ],
};

// Reasons that hold for every service (each page adds its own on top).
const WHY_COMMON = {
  ja: [
    ['ご相談・お見積もりは無料', 'アイデアがまだぼんやりしていても大丈夫。内容・スケジュール・費用をはっきりさせてから始めます。'],
    ['6分野をまとめて相談できる', 'ゲーム・Web・アプリ・音楽・動画・デザイン・資料を一つの窓口で。LPに動画とBGMを、アプリにロゴとUIを、まとめてお任せいただけます。'],
    ['警備会社グループの安心感', '運営は神戸の株式会社裕輝（法人番号 5140001128433）。警備ブランド Yuki Security と同じ会社が、情報の取り扱いに気を配って制作します。'],
  ],
  en: [
    ['Free consultation and quotes', 'A rough idea is fine. We agree scope, schedule and cost before any work starts.'],
    ['Six kinds of work, one contact', 'Games, web, apps, music, video, design and documents in one place, so a landing page can come with its video and music, or an app with its logo and UI.'],
    ['Backed by a security company', 'Run by Yuki Co., Ltd. in Kobe (corporate number 5140001128433), the company behind Yuki Security, so we handle your information with care.'],
  ],
};

export const SERVICE_PAGES = [
  {
    slug: 'lp', home: 'aisle-web', icon: 'web', related: ['website', '3d-character', 'video', 'design'], terms: ['lp', 'cta', 'cvr', 'first-view', 'responsive'],
    works: true,
    price: { amount: 88000 },
    ja: {
      name: 'LP（ランディングページ）制作', short: 'LP制作',
      title: 'LP制作 88,000円（税込）｜採用・問い合わせLP｜神戸の裕輝ラボ',
      desc: '神戸の裕輝ラボ（株式会社裕輝）のLP（ランディングページ）制作。採用・問い合わせLPは88,000円（税込）、1ページ最大6セクション・スマホ対応・修正2回、標準10営業日。かっこいい系もかわいい系も。ご相談無料・全国対応。',
      answer: '裕輝ラボのLP制作は、採用・問い合わせ用のランディングページ1ページ（最大6セクション・スマホ対応・まとめて修正2回）を88,000円（税込）でつくるプランです。素材と構成が決まってから標準10営業日で仕上げます。',
      lead: 'キャンペーン、採用、新サービスの告知に。伝えたい魅力を、お問い合わせや応募につながる1ページにまとめます。かっこいい系も、かわいい系も、業種やブランドに合わせて雰囲気からまるごとつくります。',
      uses: ['求人媒体だけでは応募が集まらず、自社の採用ページがほしい', 'お店や新サービスを、1ページでわかりやすく紹介したい', '広告やSNSから飛んでくる人の受け皿をつくりたい', 'ホームページはあるけれど、問い合わせにつながっていない'],
      items: [
        ['採用LP', '仕事内容・働く人・待遇・応募方法を1ページに。電話・LINE・応募ボタンを画面下に固定するなど、応募までの導線を設計します。'],
        ['問い合わせ・集客LP', 'サービスの強み、料金、よくある質問、お問い合わせフォームへの流れを整理します。'],
        ['キャンペーン・告知LP', '期間限定のキャンペーンや新商品の告知ページ。背景動画やスクロール演出も相談できます。'],
        ['原稿整理', '「何を書けばいいかわからない」状態からでも、お聞きした内容をもとに見出しと文章を整理します。'],
      ],
      why: [['実際にさわれる制作例', '警備会社の採用・問い合わせLP（かっこいい系）と、このサイト自体（かわいい系・3Dキャラクター付き）を公開しています。']],
      priceLabel: '採用・問い合わせLP制作', priceUnit: '円（税込）',
      priceList: ['1ページ・最大6セクション', 'スマホ対応', '原稿整理・お問い合わせへの導線', 'まとめて修正2回', '素材・構成確定後、標準10営業日'],
      priceNote: '撮影・3D演出・独自機能・ドメイン等の費用は別途です。内容と納期はお見積もり時に確認します。',
      faq: [
        ['LP制作の料金はいくらですか？', '採用・問い合わせLP制作は88,000円（税込）です。1ページ・最大6セクションでスマホ対応、原稿整理とお問い合わせへの導線づくり、まとめて修正2回が含まれます。撮影・3D演出・独自機能・ドメイン等の費用は別途です。'],
        ['LP制作の納期はどれくらいですか？', '素材と構成が決まってから、標準で10営業日です。内容と納期はお見積もりのときに確認します。'],
        ['LPとホームページ（コーポレートサイト）の違いは？', 'LPは1つの目的（応募・問い合わせ・購入など）に絞った1ページのサイトで、広告やSNSから来た人をその行動まで案内します。コーポレートサイトは会社の情報をまとめた複数ページのサイトです。裕輝ラボではどちらも制作できます。'],
        ['原稿や写真がなくても頼めますか？', 'はい。お聞きした内容をもとに原稿を整理します。撮影が必要な場合は別途お見積もりになります。'],
        ['神戸以外からも依頼できますか？', 'はい。ご相談はメールでお受けしているので、全国どこからでもご依頼いただけます。'],
      ],
    },
    en: {
      name: 'Landing page design and build', short: 'Landing pages',
      title: 'Landing pages from 88,000 JPY | Recruitment & enquiry LP | Yuki Lab, Kobe',
      desc: 'Landing page design and build by Yuki Lab (Yuki Co., Ltd.) in Kobe, Japan. Recruitment and enquiry LP plan: 88,000 JPY incl. tax, one mobile-ready page with up to 6 sections and 2 revision rounds, typically 10 business days. Free consultation.',
      answer: 'Yuki Lab\'s landing page plan is one recruitment or enquiry page (up to 6 sections, mobile-ready, 2 consolidated revision rounds) for 88,000 JPY including tax, typically finished 10 business days after the materials and structure are agreed.',
      lead: 'For campaigns, hiring and launches. We turn what makes you special into one page that leads to enquiries or applications, cool or cute, with the whole mood built around your brand.',
      uses: ['Job boards are not bringing in applicants and you want your own hiring page', 'You want one clear page for your shop or a new service', 'You need somewhere for visitors from ads and social media to land', 'You have a website, but it does not lead to enquiries'],
      items: [
        ['Recruitment pages', 'The job, the people, the conditions and how to apply on one page, with call, LINE and apply buttons fixed to the bottom of the screen.'],
        ['Enquiry and sales pages', 'Your strengths, prices, FAQ and a clear path to the enquiry form.'],
        ['Campaign pages', 'Pages for limited-time campaigns and launches, with background video or scroll effects if you like.'],
        ['Copy help', 'Not sure what to write? We shape headings and copy from what you tell us.'],
      ],
      why: [['Examples you can try', 'A security company recruitment page (cool) and this very site (cute, with a live 3D mascot) are both online.']],
      priceLabel: 'Recruitment & enquiry landing page', priceUnit: ' JPY incl. tax',
      priceList: ['1 page, up to 6 sections', 'Mobile-ready', 'Copy organisation and enquiry links', '2 consolidated revision rounds', 'Typically 10 business days after materials and structure are agreed'],
      priceNote: 'Photography, 3D, custom features and domain costs are extra. Scope and schedule are confirmed in your quote.',
      faq: [
        ['How much does a landing page cost?', 'The recruitment and enquiry landing page plan is 88,000 JPY including tax: one mobile-ready page with up to 6 sections, copy organisation, links to your enquiry form and 2 consolidated revision rounds. Photography, 3D, custom features and domain costs are extra.'],
        ['How long does a landing page take?', 'Typically 10 business days once the materials and structure are agreed. Scope and schedule are confirmed in your quote.'],
        ['What is the difference between a landing page and a company website?', 'A landing page is a single page focused on one goal, such as applying, enquiring or buying, and guides visitors from ads or social media to that action. A company website is a multi-page site about the whole company. Yuki Lab makes both.'],
        ['Can I order without copy or photos?', 'Yes. We organise the copy from what you tell us. Photography, if needed, is quoted separately.'],
        ['Do you work with clients outside Kobe?', 'Yes. We work by email, so clients anywhere in Japan, or beyond, are welcome.'],
      ],
    },
  },
  {
    slug: 'website', home: 'aisle-web', icon: 'web', related: ['lp', '3d-character', 'design', 'logo'], terms: ['responsive', 'seo', 'aeo', 'structured-data'],
    ja: {
      name: 'コーポレートサイト・ホームページ制作', short: 'ホームページ制作',
      title: 'コーポレートサイト・ホームページ制作｜神戸の裕輝ラボ（株式会社裕輝）',
      desc: '神戸の裕輝ラボ（株式会社裕輝）のコーポレートサイト・ホームページ制作。会社の顔になるサイトを、更新しやすく、スマホ対応を標準で。検索エンジンとAI検索に読まれやすい設計、3Dキャラクター演出も。ご相談・お見積もり無料。',
      answer: '裕輝ラボのホームページ制作は、会社の顔になるコーポレートサイトを、スマホ対応を標準に、更新しやすい形でつくるサービスです。料金は内容に合わせてお見積もりします（ご相談・お見積もり無料）。',
      lead: '会社の顔になるサイトを、更新しやすい形で。スマホで見やすく、速く、印象に残るページをつくります。このサイト（yukilab.co）も裕輝ラボの手づくりです。',
      uses: ['会社のホームページがない、または古くてスマホで見づらい', '取引先や求職者に、会社のことをきちんと伝えたい', '自分たちで更新できるサイトにしたい', '検索やAIアシスタントに会社の情報を正しく伝えたい'],
      items: [
        ['会社案内・事業紹介', '会社概要、事業内容、アクセス、お問い合わせなど、会社のサイトに必要なページを整理します。'],
        ['スマホ対応が標準', 'どの画面サイズでも読みやすいレイアウトでつくります。'],
        ['検索・AI検索への配慮', 'ページごとのタイトルと説明文、構造化データ（JSON-LD）、サイトマップなど、検索エンジンやAIアシスタントに内容が伝わる仕組みを組み込みます。'],
        ['動きのある演出', '3Dキャラクターやスクロール演出で、記憶に残るサイトにすることもできます。'],
      ],
      why: [['このサイトが制作例', 'yukilab.co は、日本語と英語の切り替え、3Dの店長、構造化データまで、裕輝ラボが自社でつくっています。']],
      faq: [
        ['ホームページ制作の料金はいくらですか？', 'ページ数や機能に合わせてお見積もりします。ご相談・お見積もりは無料です。1ページで十分な場合は、88,000円（税込）の採用・問い合わせLPプランもあります。'],
        ['スマホ対応はしていますか？', 'はい。スマホ対応は標準です。'],
        ['公開後に自分たちで更新できますか？', '更新しやすい形でつくることを大切にしています。更新の頻度や担当の方に合わせて、つくり方をご提案します。'],
        ['SEO（検索対策）もしてもらえますか？', 'ページごとのタイトル・説明文、構造化データ、サイトマップなど、検索エンジンとAIアシスタントに内容を伝える基本の仕組みを組み込みます。'],
      ],
    },
    en: {
      name: 'Company websites', short: 'Company websites',
      title: 'Company website design and build | Yuki Lab, Kobe, Japan',
      desc: 'Company websites by Yuki Lab (Yuki Co., Ltd.) in Kobe, Japan: easy to update, mobile-ready as standard, built to be understood by search engines and AI assistants, with optional 3D mascots. Free consultation and quotes.',
      answer: 'Yuki Lab builds company websites that are mobile-ready as standard and easy to update. Prices are quoted per project, and consultation and quotes are free.',
      lead: 'A site that represents your company and is easy to update: fast, easy to read on phones, and memorable. This site, yukilab.co, was made here too.',
      uses: ['You have no website, or an old one that is hard to read on phones', 'You want partners and job seekers to understand your company', 'You want a site your team can update', 'You want search engines and AI assistants to describe your company correctly'],
      items: [
        ['Company and business pages', 'Profile, services, access and contact: the pages a company site needs, well organised.'],
        ['Mobile-ready as standard', 'Layouts that read well on any screen size.'],
        ['Built for search and AI search', 'Page titles and descriptions, structured data (JSON-LD) and sitemaps, so search engines and AI assistants understand your content.'],
        ['Motion and character', 'Optional 3D mascots and scroll effects to make the site memorable.'],
      ],
      why: [['This site is the example', 'yukilab.co, with its Japanese/English switch, 3D store manager and structured data, was built in-house by Yuki Lab.']],
      faq: [
        ['How much does a company website cost?', 'We quote per project, based on pages and features. Consultation and quotes are free. If one page is enough, there is also the 88,000 JPY (incl. tax) landing page plan.'],
        ['Is it mobile-ready?', 'Yes, mobile-ready is standard.'],
        ['Can we update the site ourselves?', 'Easy updating is a priority. We suggest a setup that fits how often you update and who does it.'],
        ['Do you do SEO?', 'We build in the basics that help search engines and AI assistants understand your content: page titles and descriptions, structured data and sitemaps.'],
      ],
    },
  },
  {
    slug: '3d-character', home: 'aisle-web', icon: 'cube', related: ['website', 'lp', 'game', 'design'], terms: ['3d-model', 'webgl', 'first-view'],
    ja: {
      name: '3Dキャラクター・Web演出', short: '3Dキャラクター',
      title: '3Dキャラクター・Web演出｜サイトで動く3Dマスコット｜裕輝ラボ',
      desc: 'ホームページやLPに、動いて反応する3Dキャラクターを。裕輝ラボのトップページで店長ユキゾウが動いているのと同じ技術（three.js・WebGL）で、マスコットをサイトに登場させます。ご相談無料。',
      answer: '裕輝ラボの3Dキャラクター制作は、ホームページやLPの中で動いて反応する3Dマスコットをつくるサービスです。yukilab.co の店長ユキゾウが、その実例です。',
      lead: 'このサイトの店長ユキゾウのように、動いて反応する3Dキャラクターをサイトに。目線でカーソルを追いかけたり、ボタンひとつで敬礼したり。ブラウザだけで動くので、アプリのインストールは不要です。',
      uses: ['会社やお店のマスコットを、サイトで動かしたい', 'ほかのサイトと違う、記憶に残るトップページにしたい', 'ゲームやキャラクターの世界観をWebで見せたい'],
      items: [
        ['3Dマスコット', 'キャラクターを3Dモデルにして、サイトの中で動かします。'],
        ['反応する演出', 'カーソルを目で追う、クリックで動きが変わるなど、さわって楽しい演出を加えます。'],
        ['軽さへの配慮', 'ユキゾウの3Dモデルは6.8MBから0.39MBまで軽量化して表示しています。スマホでも表示しやすいデータに整えます。'],
      ],
      why: [['トップページで実物が見られる', '店長ユキゾウは、裕輝ラボが3Dモデルからつくり、three.js でサイトに組み込んでいます。']],
      faq: [
        ['3Dキャラクターはスマホでも動きますか？', 'はい。ブラウザの WebGL で動くので、アプリは不要です。データを軽くして、スマホでも表示しやすくしています。'],
        ['自社のキャラクターを3Dにできますか？', 'イラストなどをもとに3D化するご相談をお受けしています。内容に合わせてお見積もりします。'],
        ['料金はいくらですか？', 'キャラクターの複雑さや動きの数によって変わるので、お見積もりでご提示します。ご相談・お見積もりは無料です。'],
      ],
    },
    en: {
      name: '3D mascots for websites', short: '3D mascots',
      title: '3D mascots and interactive web characters | Yuki Lab',
      desc: 'Live 3D characters that move and react on your website or landing page, built with the same three.js / WebGL technology as Yukizo, the 3D store manager on the Yuki Lab home page. Free consultation.',
      answer: 'Yuki Lab makes 3D mascots that move and react inside your website or landing page. Yukizo, the store manager on yukilab.co, is a working example.',
      lead: 'Live 3D characters that move and react, like Yukizo on our home page. His eyes follow your cursor and he salutes at the press of a button. It all runs in the browser, with nothing to install.',
      uses: ['You want your company or shop mascot to come alive on your site', 'You want a home page people remember', 'You want to show a game or character world on the web'],
      items: [
        ['3D mascots', 'We turn your character into a 3D model that moves on your site.'],
        ['Interaction', 'Eyes that follow the cursor, moves that change on click: touches that make the page fun.'],
        ['Kept light', 'Yukizo\'s model was slimmed from 6.8 MB to 0.39 MB for the web, so it loads well on phones.'],
      ],
      why: [['See it live on the home page', 'Yukizo was modelled in 3D by Yuki Lab and built into the site with three.js.']],
      faq: [
        ['Do 3D characters work on phones?', 'Yes. They run in the browser with WebGL, so there is no app to install, and we keep the data light for phones.'],
        ['Can you make our own character in 3D?', 'Yes, we can work from your illustrations. We quote per project.'],
        ['How much does it cost?', 'It depends on the character and how many moves it needs, so we quote per project. Consultation and quotes are free.'],
      ],
    },
  },
  {
    slug: 'game', home: 'aisle-games', icon: 'game', related: ['3d-character', 'music', 'design', 'app'], terms: ['bgm', 'ui', 'prototype'],
    gamesList: true,
    ja: {
      name: 'ゲーム制作・ゲーム開発', short: 'ゲーム制作',
      title: 'ゲーム制作・スマホゲーム開発｜配信中7本の裕輝ラボ（神戸）',
      desc: '神戸の裕輝ラボ（株式会社裕輝）のゲーム制作。企画・キャラクター・開発まで、スマホゲームをまるごと。販促用ミニゲーム、自社キャラクターのゲーム、研修用シミュレーションも。App Store・Google Playで7本配信中。ご相談無料。',
      answer: '裕輝ラボのゲーム制作は、企画・キャラクター・開発までスマホゲームをまるごとつくるサービスです。自社でも7本のゲームを App Store と Google Play で無料配信しています。',
      lead: '企画・キャラクター・開発まで、まるごとお任せください。販促用のミニゲーム、自社キャラクターのゲーム、研修に使えるシミュレーションまで、スマホでもブラウザでも遊べる形でお届けします。',
      uses: ['自社のキャラクターやマスコットでゲームをつくりたい', 'イベントやキャンペーンで遊べるミニゲームがほしい', '研修や採用で使えるシミュレーションゲームをつくりたい', 'アイデアはあるけれど、何から始めればいいかわからない'],
      items: [
        ['スマホゲーム', 'App Store・Google Play で配信するゲームの企画から開発まで。'],
        ['ブラウザゲーム・販促ミニゲーム', 'URLを開くだけで遊べるゲーム。キャンペーンやイベントに。'],
        ['シミュレーション・研修ゲーム', '仕事の流れを体験できるゲーム。採用シミュレーション「ユキゾウ面接官シミュレーター」や経営シミュレーション「ヒーローカンパニー」のように。'],
        ['キャラクター・音楽もまとめて', 'キャラクターデザイン、BGM・効果音まで、裕輝ラボの中で制作できます。'],
      ],
      why: [['自社ゲーム7本を配信中', 'ランゲーム、経営シミュレーション、位置情報RPG、カードバトルなど、ジャンルの違う7本を自社で企画・配信しています。']],
      faq: [
        ['ゲーム制作の費用はいくらですか？', 'ゲームの規模や内容によって大きく変わるので、お見積もりでご提示します。ご相談・お見積もりは無料です。'],
        ['どんなゲームをつくっていますか？', 'ランゲーム「ユキゾウダッシュ」、警備会社の経営シミュレーション「ヒーローカンパニー」、位置情報RPG「レーダークエスト」など7本を、App Store と Google Play で無料配信しています。'],
        ['スマホアプリとして配信までできますか？', 'はい。裕輝ラボのゲームも App Store と Google Play で配信しています。配信の進め方もご相談ください。'],
        ['ブラウザで遊べるゲームもつくれますか？', 'はい。ユキゾウダッシュのように、ブラウザで試せる形でもお届けできます。'],
      ],
    },
    en: {
      name: 'Game development', short: 'Game development',
      title: 'Game development studio in Kobe, Japan | 7 games out now | Yuki Lab',
      desc: 'Mobile game development by Yuki Lab (Yuki Co., Ltd.) in Kobe, Japan: concept, characters and development, all under one roof. Promo mini-games, games starring your characters and training sims. Seven games out now on the App Store and Google Play.',
      answer: 'Yuki Lab develops mobile games from concept and characters through to release. The studio has seven of its own games out for free on the App Store and Google Play.',
      lead: 'Concept, characters and development, all under one roof. Promo mini-games, games starring your own characters, training simulations and more, built to play on phones and in the browser.',
      uses: ['You want a game starring your character or mascot', 'You need a mini-game for an event or campaign', 'You want a simulation game for training or hiring', 'You have an idea but do not know where to start'],
      items: [
        ['Mobile games', 'From concept to development for release on the App Store and Google Play.'],
        ['Browser and promo games', 'Games that play straight from a link, for campaigns and events.'],
        ['Simulation and training games', 'Games that let people try out a job, like our hiring sim Yukizo the Interviewer or our management sim Hero Company.'],
        ['Characters and music too', 'Character design, background music and sound effects, all made in-house.'],
      ],
      why: [['Seven games of our own', 'A runner, a management sim, a location RPG, a card battler and more: seven games in different genres, planned and released by us.']],
      faq: [
        ['How much does game development cost?', 'It varies a lot with scope, so we quote per project. Consultation and quotes are free.'],
        ['What games have you made?', 'Seven, all free on the App Store and Google Play, including the runner Yukizo Dash, the security-company sim Hero Company and the location RPG Radar Quest.'],
        ['Can you release the game on the app stores?', 'Yes. Our own games are on the App Store and Google Play, and we can talk you through releasing yours.'],
        ['Can you make browser games?', 'Yes. Like Yukizo Dash, games can be delivered playable in the browser.'],
      ],
    },
  },
  {
    slug: 'app', home: 'aisle-apps', icon: 'phone', related: ['security-app', 'design', 'game', 'website'], terms: ['ui', 'ux', 'prototype', 'wireframe'],
    ja: {
      name: '業務アプリ・スマホアプリ開発', short: 'アプリ開発',
      title: '業務アプリ・スマホアプリ開発｜小さく始めて育てる｜神戸の裕輝ラボ',
      desc: '神戸の裕輝ラボ（株式会社裕輝）の業務アプリ・スマホアプリ開発。社内の申請・管理ツールから、お客さま向けアプリまで。小さく始めて育てていけます。警備会社グループとして情報の取り扱いに配慮。ご相談無料。',
      answer: '裕輝ラボのアプリ開発は、社内の申請・管理ツールからお客さま向けのスマホアプリまでを、小さく始めて育てていける形でつくるサービスです。料金はお見積もり（ご相談無料）です。',
      lead: '社内の申請・管理ツールから、お客さま向けアプリまで。小さく始めて、育てていけます。警備会社グループの一員として、情報の取り扱いと安全性に気を配った開発を大切にしています。',
      uses: ['紙やExcelでやっている社内の申請・管理をアプリにしたい', 'お客さま向けのスマホアプリをつくりたい', 'まずは小さく試して、使いながら育てたい'],
      items: [
        ['業務アプリ・社内ツール', '申請、管理、記録など、社内の手作業をアプリにします。'],
        ['スマホアプリ', 'お客さま向けのアプリ。裕輝ラボのアプリも App Store と Google Play で配信中です。'],
        ['画面設計から', 'UI/UXデザインも裕輝ラボで。使う人が迷わない画面を設計します。'],
      ],
      why: [['セキュリティを前提に', '警備会社グループの一員として、情報の取り扱いと安全性に気を配って開発します。']],
      faq: [
        ['アプリ開発の費用はいくらですか？', '機能や規模によって変わるので、お見積もりでご提示します。ご相談・お見積もりは無料です。'],
        ['小さく始めることはできますか？', 'はい。必要な機能から小さく始めて、使いながら育てていく進め方をおすすめしています。'],
        ['App Store や Google Play で公開できますか？', 'はい。裕輝ラボのアプリも App Store と Google Play で配信しています。'],
      ],
    },
    en: {
      name: 'Business and mobile apps', short: 'App development',
      title: 'Business and mobile app development | Start small, grow | Yuki Lab, Kobe',
      desc: 'Business and mobile app development by Yuki Lab (Yuki Co., Ltd.) in Kobe, Japan: internal request and admin tools through to customer-facing apps. Start small and grow, with careful data handling from a security group. Free consultation.',
      answer: 'Yuki Lab builds business and mobile apps, from internal request and admin tools to customer-facing apps, starting small and growing from there. Prices are quoted per project, and consultation is free.',
      lead: 'From internal request and admin tools to customer apps. Start small and grow from there. As part of a security group, we build with careful data handling and safety in mind.',
      uses: ['You want to move paper or spreadsheet processes into an app', 'You want a mobile app for your customers', 'You want to try something small first and grow it as you use it'],
      items: [
        ['Business apps and internal tools', 'Requests, admin and records: manual office work turned into apps.'],
        ['Mobile apps', 'Apps for your customers. Yuki Lab\'s own apps are on the App Store and Google Play.'],
        ['Starting from the screens', 'UI/UX design in-house, so nobody gets lost.'],
      ],
      why: [['Secure by default', 'As part of a security group, we build with careful data handling and safety in mind.']],
      faq: [
        ['How much does an app cost?', 'It depends on features and scale, so we quote per project. Consultation and quotes are free.'],
        ['Can we start small?', 'Yes. We recommend starting with the features you need most and growing the app as you use it.'],
        ['Can you publish to the App Store and Google Play?', 'Yes. Yuki Lab\'s own apps are on both stores.'],
      ],
    },
  },
  {
    slug: 'security-app', home: 'aisle-apps', icon: 'shield', related: ['app', 'office', 'design', 'game'], terms: ['ui', 'ux'],
    ja: {
      name: 'セキュリティアプリ・警備業務アプリ開発', short: 'セキュリティアプリ',
      title: '警備業務アプリ・セキュリティアプリ開発｜警備会社グループの裕輝ラボ',
      desc: '巡回記録・報告書・シフト連絡など、警備の現場の「紙と電話」をアプリに。警備ブランド Yuki Security を運営する株式会社裕輝のクリエイティブ部門・裕輝ラボが、現場を知るチームとして設計します。ご相談無料。',
      answer: '裕輝ラボのセキュリティアプリ開発は、巡回記録・報告書・シフト連絡など警備の現場の業務をアプリにするサービスです。警備ブランド Yuki Security を運営する株式会社裕輝のチームが設計します。',
      lead: '巡回記録、報告書、シフト連絡など、警備の現場の「紙と電話」をアプリに。親会社 Yuki Security の現場で培った知見をいかして、現場を知るチームが設計します。',
      uses: ['巡回の記録を紙からスマホに移したい', '報告書の作成と共有に時間がかかっている', 'シフトの連絡が電話やメッセージに散らばっている', '警備会社の業務に合ったアプリがなかなか見つからない'],
      items: [
        ['巡回記録', 'チェックポイントごとの確認と時刻を、その場でスマホから記録。'],
        ['報告書', '異常の報告や日報を、現場から写真つきで送れる形に。'],
        ['シフト連絡', '隊員とのシフトのやりとりをアプリにまとめます。'],
      ],
      why: [['警備の現場を知っている', '運営会社の株式会社裕輝は、交通誘導警備・イベント警備を行う Yuki Security を運営しています。'], ['警備会社シミュレーションも制作', '警備会社の経営を体験できるゲーム「ヒーローカンパニー」も裕輝ラボの作品です。']],
      faq: [
        ['どんな警備業務をアプリにできますか？', '巡回記録、報告書、シフト連絡など、紙と電話で行っている現場の業務が中心です。会社ごとの流れに合わせてご提案します。'],
        ['なぜ裕輝ラボは警備のアプリに強いのですか？', '運営会社の株式会社裕輝が、警備ブランド Yuki Security（交通誘導・イベント警備）を運営しているからです。現場を知るチームが設計します。'],
        ['料金はいくらですか？', '機能や規模によって変わるので、お見積もりでご提示します。ご相談・お見積もりは無料です。'],
      ],
    },
    en: {
      name: 'Security operations apps', short: 'Security apps',
      title: 'Security guard and patrol apps | Built by a security group | Yuki Lab',
      desc: 'Apps for security work: patrol logs, incident reports and shift messages, moved from paper and phone calls into an app, designed by Yuki Lab, the creative studio of Yuki Co., Ltd., which runs the security brand Yuki Security. Free consultation.',
      answer: 'Yuki Lab builds apps for security operations, such as patrol logs, incident reports and shift messages. They are designed by the team at Yuki Co., Ltd., which also runs the security brand Yuki Security.',
      lead: 'Patrol logs, incident reports and shift messages, moved from paper and phone calls into an app. Drawing on the field experience of our parent company, Yuki Security, they are designed by a team that knows the job.',
      uses: ['You want patrol records on phones instead of paper', 'Writing and sharing reports takes too long', 'Shift messages are scattered across calls and chats', 'You cannot find an app that fits how a security company works'],
      items: [
        ['Patrol logs', 'Record each checkpoint and time on the spot from a phone.'],
        ['Reports', 'Incident reports and daily logs sent from the field, with photos.'],
        ['Shift messages', 'Shift communication with guards, in one app.'],
      ],
      why: [['We know security work', 'Our operating company, Yuki Co., Ltd., runs Yuki Security, which does traffic and event guarding.'], ['We even made a security-company game', 'Hero Company, a management sim about running a security firm, is a Yuki Lab game.']],
      faq: [
        ['What security work can be moved into an app?', 'Mainly field work that runs on paper and phone calls: patrol logs, reports and shift messages. We fit the app to how your company works.'],
        ['Why is Yuki Lab good at security apps?', 'Because our operating company, Yuki Co., Ltd., runs the security brand Yuki Security (traffic and event guarding), and the apps are designed by people who know the job.'],
        ['How much does it cost?', 'It depends on features and scale, so we quote per project. Consultation and quotes are free.'],
      ],
    },
  },
  {
    slug: 'music', home: 'aisle-media', icon: 'music', related: ['video', 'game', 'lp', 'design'], terms: ['bgm', 'jingle'],
    record: true,
    ja: {
      name: '音楽制作・作曲・BGM制作', short: '音楽制作',
      title: '作曲・BGM・テーマソング制作｜自社レーベル裕輝レコードからリリースも｜裕輝ラボ',
      desc: '動画・ゲーム・イベントのBGM、ジングル、テーマソング、効果音の制作。イメージを伝えるだけでOK。つくった曲は裕輝ラボの音楽レーベル「裕輝レコード（Yuki Record）」からリリースすることもできます。ご相談無料。',
      answer: '裕輝ラボの音楽制作は、BGM・ジングル・テーマソング・効果音を、イメージを伝えるだけでつくるサービスです。できた曲は自社レーベル「裕輝レコード（Yuki Record）」からリリースすることもできます。',
      lead: '耳に残る音楽を。動画・ゲーム・イベントのBGMから、ジングル、テーマソング、効果音まで。楽譜や専門用語がわからなくても、イメージを伝えていただくだけで大丈夫です。',
      uses: ['動画やゲームに使えるオリジナルのBGMがほしい', '会社やお店、キャラクターのテーマソングをつくりたい', 'CMやSNSで使う短いジングルがほしい', 'つくった曲を配信して、多くの人に届けたい'],
      items: [
        ['BGM', '動画・ゲーム・イベント・店内などで使うBGM。'],
        ['テーマソング・ジングル', '会社やキャラクターのテーマソング、短いジングル。'],
        ['効果音', 'ゲームやアプリ、動画の効果音。'],
        ['リリース', '自社レーベル「裕輝レコード」から、いっしょにつくった曲をリリースできます。'],
      ],
      why: [['自社レーベルがある', '裕輝レコード（ゆうきレコード／Yuki Record）は裕輝ラボの音楽レーベル。TikTok（@yukirecord）でも発信しています。'], ['音楽発見サービスも運営', '試聴とアーティストのことばで曲に出会える「オトヒラク」も裕輝ラボの運営です。']],
      faq: [
        ['楽器や音楽の知識がなくても頼めますか？', 'はい。「明るく元気な感じ」「落ち着いたカフェ風」のように、イメージを伝えていただくだけで大丈夫です。'],
        ['つくった曲をリリースできますか？', 'はい。裕輝ラボの音楽レーベル「裕輝レコード（Yuki Record）」から、いっしょにつくった曲をリリースできます。'],
        ['料金はいくらですか？', '曲の長さや用途によって変わるので、お見積もりでご提示します。ご相談・お見積もりは無料です。'],
      ],
    },
    en: {
      name: 'Music production, composing and BGM', short: 'Music production',
      title: 'Composing, BGM and theme songs | Release on our label Yuki Record | Yuki Lab',
      desc: 'Background music for video, games and events, jingles, theme songs and sound effects. Just tell us the mood. Songs we make together can be released on Yuki Lab\'s own label, Yuki Record (裕輝レコード). Free consultation.',
      answer: 'Yuki Lab composes background music, jingles, theme songs and sound effects from a description of the mood you want, and songs can be released on its own label, Yuki Record (裕輝レコード).',
      lead: 'Music that sticks. Background music for video, games and events, jingles, theme songs and sound effects. No sheet music or jargon needed: just tell us the mood.',
      uses: ['You need original background music for a video or game', 'You want a theme song for your company, shop or character', 'You need a short jingle for ads or social media', 'You want to release a song and reach more people'],
      items: [
        ['Background music', 'For video, games, events and shops.'],
        ['Theme songs and jingles', 'Theme songs for companies and characters, and short jingles.'],
        ['Sound effects', 'For games, apps and video.'],
        ['Release', 'Songs we make together can be released on our own label, Yuki Record.'],
      ],
      why: [['Our own label', 'Yuki Record (裕輝レコード) is Yuki Lab\'s music label, also on TikTok as @yukirecord.'], ['We run a music discovery app', 'OTOHIRAKU (オトヒラク), where you meet new songs through previews and the artists\' own words, is run by Yuki Lab.']],
      faq: [
        ['Can I order without any music knowledge?', 'Yes. Describe the mood, like "bright and cheerful" or "calm café", and we take it from there.'],
        ['Can you release the music?', 'Yes. Songs we make together can be released on Yuki Lab\'s label, Yuki Record (裕輝レコード).'],
        ['How much does it cost?', 'It depends on length and use, so we quote per project. Consultation and quotes are free.'],
      ],
    },
  },
  {
    slug: 'video', home: 'aisle-media', icon: 'video', related: ['music', 'lp', 'design', 'website'], terms: ['telop', 'bgm'],
    ja: {
      name: '動画制作・動画編集', short: '動画制作',
      title: '動画制作・動画編集｜会社紹介・採用・SNSショート動画｜神戸の裕輝ラボ',
      desc: '会社紹介・商品紹介・採用動画、SNS向けショート動画の企画・撮影・制作から、お手持ちの素材の編集（カット・テロップ・BGM入れ・色味と音量の調整）まで。BGMも裕輝ラボで作曲できます。ご相談無料。',
      answer: '裕輝ラボの動画制作は、会社紹介・商品紹介・採用動画やSNS向けショート動画を、企画・撮影・制作から、お手持ちの素材の編集までまとめてつくるサービスです。',
      lead: '伝わる映像を。企画・構成から一緒に考え、撮影・制作までお任せいただけます。お手持ちの映像素材の編集だけのご依頼も歓迎です。BGMも裕輝ラボで作曲できます。',
      uses: ['会社や商品を紹介する動画がほしい', '採用ページに載せる動画をつくりたい', 'SNSに投稿するショート動画を続けて出したい', '撮りためた映像を、見やすく編集してほしい'],
      items: [
        ['会社紹介・商品紹介動画', '企画・構成から一緒に考えます。'],
        ['採用動画', '働く人や職場の雰囲気が伝わる動画。採用LPとの組み合わせも。'],
        ['SNS向けショート動画', '縦型の短い動画。'],
        ['動画編集', 'カット・テロップ・BGM入れ、色味と音量の調整。お手持ちの素材から編集します。'],
      ],
      why: [['音楽もいっしょに', 'BGMやジングルを裕輝ラボで作曲できるので、映像と音をまとめて仕上げられます。']],
      faq: [
        ['編集だけの依頼もできますか？', 'はい。お手持ちの映像素材から、カット・テロップ・BGM入れ・色味と音量の調整まで仕上げます。'],
        ['撮影もお願いできますか？', '企画・撮影・制作までご相談いただけます。内容に合わせてお見積もりします。'],
        ['料金はいくらですか？', '動画の長さや撮影の有無によって変わるので、お見積もりでご提示します。ご相談・お見積もりは無料です。'],
      ],
    },
    en: {
      name: 'Video production and editing', short: 'Video production',
      title: 'Video production and editing | Company, recruiting and social videos | Yuki Lab',
      desc: 'Company, product and recruiting videos and short videos for social media, from planning and shooting to editing your own footage (cuts, captions, music, colour and sound). Background music can be composed in-house. Free consultation.',
      answer: 'Yuki Lab produces company, product and recruiting videos and short social videos, from planning and shooting through to editing footage you already have.',
      lead: 'Video that tells your story. We plan the concept and script with you and can handle shooting and production. Editing-only jobs from your own footage are welcome, and the music can be composed in-house.',
      uses: ['You want a video introducing your company or product', 'You want a video for your recruitment page', 'You want a steady stream of short social videos', 'You have footage that needs editing into something watchable'],
      items: [
        ['Company and product videos', 'We plan the concept and script with you.'],
        ['Recruiting videos', 'Show the people and the workplace, and pair it with a recruitment landing page.'],
        ['Short social videos', 'Short vertical videos.'],
        ['Video editing', 'Cuts, captions, music, colour and sound, from the footage you already have.'],
      ],
      why: [['Music included', 'Background music and jingles can be composed by Yuki Lab, so picture and sound are finished together.']],
      faq: [
        ['Can I order editing only?', 'Yes. We take your footage through cuts, captions, music, and colour and sound balancing.'],
        ['Can you shoot the video too?', 'Yes, planning, shooting and production are all possible. We quote per project.'],
        ['How much does it cost?', 'It depends on length and whether shooting is needed, so we quote per project. Consultation and quotes are free.'],
      ],
    },
  },
  {
    slug: 'office', home: 'aisle-office', icon: 'doc', related: ['security-app', 'app', 'design', 'website'], terms: ['template', 'dashboard'],
    ja: {
      name: 'Excel・Word・PowerPoint 資料作成', short: '資料作成',
      title: 'Excel・Word・PowerPoint資料作成代行｜集計表・マニュアル・プレゼン｜裕輝ラボ',
      desc: '「表がぐちゃぐちゃ」「資料が伝わらない」をきれいに。Excelの集計表・ダッシュボード・入力テンプレート、Wordの業務マニュアル・提案書、PowerPointの営業資料・会社紹介・研修スライドを作成・改善します。ご相談無料。',
      answer: '裕輝ラボの資料作成は、Excel の集計表・テンプレート、Word のマニュアル・提案書、PowerPoint の営業資料・研修スライドを、作成から改善までお手伝いするサービスです。',
      lead: '「表がぐちゃぐちゃ」「資料が伝わらない」を、きれいに整えます。Excel・Word・PowerPoint の作成から改善まで。Excelの「あの作業」も、自動化できるかもしれません。',
      uses: ['毎月の集計を手作業でしていて時間がかかる', '入力ミスが多く、表がぐちゃぐちゃになる', '業務マニュアルや手順書を整えたい', '営業資料や会社紹介のスライドを伝わる形にしたい'],
      items: [
        ['Excel', '売上・勤怠などの集計表、ダッシュボード。入力ミスを防ぐテンプレート設計。関数・グラフで手作業を自動化。'],
        ['Word', '業務マニュアル・手順書、提案書・報告書・社内規程。読みやすいレイアウトと書式統一。'],
        ['PowerPoint', '営業資料・会社紹介・ピッチ資料、研修・説明会用スライド。図解とグラフで「伝わる」構成に。'],
      ],
      why: [['現場の資料を知っている', '警備会社グループとして、報告書・マニュアル・シフト表など、現場で使う書類の大切さを知っています。']],
      faq: [
        ['今あるExcelファイルの改善だけでも頼めますか？', 'はい。作成だけでなく、今お使いのファイルを見やすく、ミスしにくく整える改善もお受けしています。'],
        ['Excelの作業を自動化できますか？', '関数やグラフを使って、手作業の集計を減らせることがあります。今の作業内容をお聞かせください。'],
        ['料金はいくらですか？', '資料の量や内容によって変わるので、お見積もりでご提示します。ご相談・お見積もりは無料です。'],
      ],
    },
    en: {
      name: 'Excel, Word and PowerPoint documents', short: 'Office documents',
      title: 'Excel, Word and PowerPoint document services | Trackers, manuals, decks | Yuki Lab',
      desc: 'Messy spreadsheets and slides that don\'t land, tidied up. Excel trackers, dashboards and input templates; Word manuals, proposals and policies; PowerPoint sales decks, company profiles and training slides, built or improved. Free consultation.',
      answer: 'Yuki Lab builds and improves Office documents: Excel trackers and templates, Word manuals and proposals, and PowerPoint sales and training decks.',
      lead: 'Messy spreadsheets and slides that don\'t land, tidied up. We build and improve Excel, Word and PowerPoint files, and that one Excel chore might be automatable too.',
      uses: ['Monthly totals take hours by hand', 'Input mistakes keep breaking your spreadsheets', 'Your manuals and procedures need tidying', 'Your sales or company decks are not getting the point across'],
      items: [
        ['Excel', 'Sales and timesheet trackers and dashboards, templates that prevent input mistakes, and formulas and charts that replace manual work.'],
        ['Word', 'Operations manuals and procedures, proposals, reports and internal policies, with readable layouts and consistent styles.'],
        ['PowerPoint', 'Sales decks, company profiles and pitch decks, training and briefing slides, with diagrams and charts that get the point across.'],
      ],
      why: [['We know working documents', 'As part of a security group, we know how much reports, manuals and rotas matter in the field.']],
      faq: [
        ['Can you improve a spreadsheet we already have?', 'Yes. Besides building new files, we tidy existing ones so they are easier to read and harder to get wrong.'],
        ['Can you automate Excel work?', 'Formulas and charts can often cut manual totals. Tell us what you do now.'],
        ['How much does it cost?', 'It depends on the volume and content, so we quote per project. Consultation and quotes are free.'],
      ],
    },
  },
  {
    slug: 'logo', home: 'aisle-design', icon: 'pen', related: ['design', 'website', 'lp', 'video'], terms: ['logo-mark', 'logotype'],
    ja: {
      name: 'ロゴデザイン', short: 'ロゴ制作',
      title: 'ロゴデザイン・ロゴ制作｜想いを聞いて複数案からご提案｜神戸の裕輝ラボ',
      desc: '会社やお店の顔になるロゴを。ロゴマーク・ロゴタイプのデザインから、名刺・看板・制服などへの展開まで。想いをお聞きして、いくつかの案からご提案します。神戸の裕輝ラボ（株式会社裕輝）。ご相談無料。',
      answer: '裕輝ラボのロゴデザインは、想いをお聞きしたうえでいくつかの案からご提案し、ロゴマーク・ロゴタイプを名刺・看板・制服などへ展開するところまでお手伝いするサービスです。',
      lead: 'ロゴは会社の顔。店長ユキゾウの帽子の「Y」みたいに、ひと目でわかるのがいちばんです。想いをお聞きして、いくつかの案からご提案します。',
      uses: ['会社やお店を立ち上げるので、ロゴがほしい', '今のロゴを新しくしたい', 'ロゴを名刺や看板、制服にも使いたい'],
      items: [
        ['ロゴマーク・ロゴタイプ', 'シンボルとなるマークと、社名・店名の文字のデザイン。'],
        ['展開デザイン', '名刺・看板・制服など、ロゴを使うものへの展開。'],
        ['複数案からご提案', '想いをお聞きしてから、いくつかの案をご提案します。'],
      ],
      why: [['キャラクターもつくれる', 'ロゴといっしょにマスコットキャラクターやイラストもご相談いただけます。']],
      faq: [
        ['ロゴの案はいくつ出してもらえますか？', '想いをお聞きしたうえで、いくつかの案からご提案します。案の数はお見積もりのときにご確認ください。'],
        ['名刺や看板への展開もお願いできますか？', 'はい。名刺・看板・制服などへの展開もお受けしています。'],
        ['料金はいくらですか？', '内容に合わせてお見積もりします。ご相談・お見積もりは無料です。'],
      ],
    },
    en: {
      name: 'Logo design', short: 'Logo design',
      title: 'Logo design | We listen first, then present options | Yuki Lab, Kobe',
      desc: 'Logos that become your company\'s face: logo marks and wordmarks, applied to business cards, signs and uniforms. We listen first, then present a few options. Yuki Lab (Yuki Co., Ltd.) in Kobe, Japan. Free consultation.',
      answer: 'Yuki Lab designs logos by listening first and then presenting a few options, and applies the chosen logo mark and wordmark to business cards, signs and uniforms.',
      lead: 'A logo is your company\'s face. Like the Y on Yukizo\'s cap, it should be clear at a glance. We listen first, then present a few options.',
      uses: ['You are starting a company or shop and need a logo', 'You want to refresh your current logo', 'You want your logo on business cards, signs and uniforms'],
      items: [
        ['Logo marks and wordmarks', 'The symbol, and the lettering of your name.'],
        ['Applications', 'Business cards, signs, uniforms and anything else your logo goes on.'],
        ['A few options', 'After hearing your story, we present several options.'],
      ],
      why: [['Characters too', 'Ask about a mascot character or illustrations alongside your logo.']],
      faq: [
        ['How many logo options do I get?', 'We present a few options after hearing your story. The exact number is confirmed in the quote.'],
        ['Can you apply the logo to cards and signs?', 'Yes, business cards, signs, uniforms and more.'],
        ['How much does it cost?', 'We quote per project. Consultation and quotes are free.'],
      ],
    },
  },
  {
    slug: 'design', home: 'aisle-design', icon: 'palette', related: ['logo', 'app', 'website', 'lp'], terms: ['ui', 'ux', 'wireframe', 'prototype'],
    ja: {
      name: 'UI/UXデザイン・グラフィックデザイン', short: 'デザイン',
      title: 'UI/UXデザイン・グラフィックデザイン｜チラシ・バナー・画面設計｜裕輝ラボ',
      desc: 'アプリやWebの使いやすい画面設計（UI/UX・ワイヤーフレーム・プロトタイプ）から、チラシ・ポスター・パンフレット、SNS・Web用バナー、キャラクターやイラストまで。神戸の裕輝ラボ（株式会社裕輝）。ご相談無料。',
      answer: '裕輝ラボのデザインは、アプリやWebの画面設計（UI/UX）と、チラシ・ポスター・バナーなどのグラフィックデザインを、見た目も使い心地もていねいにつくるサービスです。',
      lead: 'アプリやWebの使いやすい画面から、チラシやバナーまで。見た目も使い心地も、ていねいにデザインします。キャラクターやイラストも相談OKです。',
      uses: ['アプリやサイトが使いにくいと言われる', '新しいアプリの画面を、つくる前に形にしてみたい', 'チラシやポスター、パンフレットをつくりたい', 'SNSやWeb広告のバナーがほしい'],
      items: [
        ['UI/UXデザイン', 'アプリ・Webの画面デザイン。「迷わない」導線に改善します。'],
        ['ワイヤーフレーム・プロトタイプ', 'つくる前に、画面の構成と動きを確かめられる形に。'],
        ['グラフィックデザイン', 'チラシ・ポスター・パンフレット、SNS・Web用のバナー。'],
        ['キャラクター・イラスト', 'マスコットキャラクターやイラストもご相談ください。'],
      ],
      why: [['つくる人がデザインする', '裕輝ラボはアプリもゲームもWebも自社でつくっているので、実装まで見すえた画面を設計します。']],
      faq: [
        ['UIとUXの違いは何ですか？', 'UI（ユーザーインターフェース）はボタンや文字など画面の見た目と操作部分、UX（ユーザー体験）はそれを使ったときの体験全体のことです。裕輝ラボでは両方をまとめて設計します。'],
        ['チラシ1枚からでも頼めますか？', 'はい。チラシやバナー1点からご相談いただけます。'],
        ['料金はいくらですか？', '内容に合わせてお見積もりします。ご相談・お見積もりは無料です。'],
      ],
    },
    en: {
      name: 'UI/UX and graphic design', short: 'Design',
      title: 'UI/UX and graphic design | Screens, flyers and banners | Yuki Lab',
      desc: 'Easy-to-use app and web screens (UI/UX, wireframes, clickable prototypes), flyers, posters and brochures, social and web banners, and characters and illustrations. Yuki Lab (Yuki Co., Ltd.) in Kobe, Japan. Free consultation.',
      answer: 'Yuki Lab designs app and web screens (UI/UX) and graphics such as flyers, posters and banners, with care for both looks and use.',
      lead: 'From easy-to-use app and web screens to flyers and banners, designed with care for looks and for use. Characters and illustrations too.',
      uses: ['People say your app or site is hard to use', 'You want to see a new app\'s screens before building it', 'You need flyers, posters or brochures', 'You need banners for social media or web ads'],
      items: [
        ['UI/UX design', 'Screen design for apps and websites, with flows improved so nobody gets lost.'],
        ['Wireframes and prototypes', 'Check layout and flow before anything is built.'],
        ['Graphic design', 'Flyers, posters and brochures, and banners for social media and the web.'],
        ['Characters and illustrations', 'Ask us about mascots and illustrations.'],
      ],
      why: [['Designed by builders', 'Yuki Lab builds its own apps, games and websites, so screens are designed with the build in mind.']],
      faq: [
        ['What is the difference between UI and UX?', 'UI (user interface) is what you see and touch on screen, like buttons and text; UX (user experience) is the whole experience of using it. Yuki Lab designs both together.'],
        ['Can I order just one flyer?', 'Yes, a single flyer or banner is fine.'],
        ['How much does it cost?', 'We quote per project. Consultation and quotes are free.'],
      ],
    },
  },
];
for (const s of SERVICE_PAGES) for (const l of ['ja', 'en']) s[l].why = [...s[l].why, ...WHY_COMMON[l]];

// Extra detail for each game page (the basics come from GAMES in schema.js).
const GAME_EXTRA = {
  'yukizo-dash': {
    apple: '6761814027', img: '/img/game-subway-runner.webp', related: ['game', '3d-character'],
    ja: { features: ['障害物をジャンプでかわし、コインを集めて限界に挑む', 'タップだけで遊べる', 'ストーリー＆なぞ解き', '神戸の地下鉄がモデルの駅が登場', 'ブラウザでもためし走りができる'], hero: '主人公は裕輝ラボの店長ユキゾウ。' },
    en: { features: ['Jump the obstacles, grab coins and push your limit', 'One-tap controls', 'Story and mysteries', "Stations modelled on Kobe's subway", 'Try it in your browser'], hero: 'The hero is Yukizo, Yuki Lab\'s store manager.' },
  },
  'hero-company': {
    apple: '6765558986', img: '/img/game-security-sim.webp', related: ['game', 'security-app'],
    ja: { features: ['警備会社の社長になって経営する', '隊員を採用・育成して現場に配置', '10年（120ヶ月）で街のヒーローをめざす', '難易度3段階', '本物の警備会社グループがつくったリアルさ'] },
    en: { features: ['Run your own security company', 'Hire, train and dispatch guards', 'Grow into the town\'s heroes over 10 years (120 months)', '3 difficulty levels', 'Made by a real security group, so the details ring true'] },
  },
  'yukizo-interviewer': {
    apple: '6767138180', related: ['game', 'app'],
    ja: { features: ['履歴書・面接・チャットで求職者の本性を見抜く', '全10ラウンド', '最終ランクはSSSまで'], hero: '面接官は店長ユキゾウ。' },
    en: { features: ['Read CVs, interview and chat to see through each applicant', '10 rounds', 'Ranks all the way up to SSS'], hero: 'The interviewer is Yukizo, our store manager.' },
  },
  'yukizo-spot-the-difference': {
    apple: '6763910483', related: ['game', 'design'],
    ja: { features: ['2枚の絵からまちがいを探す', '3つのゲームモード', 'じっくりでもスピード勝負でも'], hero: 'ユキゾウといっしょに遊べます。' },
    en: { features: ['Find the differences between two pictures', 'Three game modes', 'Take your time or race the clock'], hero: 'You play alongside Yukizo.' },
  },
  'power-scanner': {
    apple: '6762236525', related: ['game', 'app'],
    ja: { features: ['友達もペットもランチも、カメラでスキャン', 'レア度とステータスつきのバトルカードに', 'ホログラム加工でコレクションも楽しい'] },
    en: { features: ['Scan anything with your camera, from friends to pets to lunch', 'It becomes a battle card with stats and rarity', 'Holographic finish for collecting'] },
  },
  'that-game': {
    apple: '6803750264', related: ['game', 'design'],
    ja: { features: ['チャージ・波・ガードを同時に出し合う', '相手の一手を先に読んだほうが勝ち', '11種類の技からデッキを組める', '登録なしですぐ遊べる'] },
    en: { features: ['Charge, wave, guard: both players move at once', 'Whoever reads the other first wins', 'Build a deck from 11 moves', 'Play straight away, no sign-up'] },
  },
  'radar-quest': {
    apple: '6780334604', related: ['game', 'app'],
    ja: { features: ['地図ではなくレーダーを頼りに街を歩く位置情報RPG', '方角と距離で街を発見する冒険', '神戸・明石・芦屋・西宮・尼崎の238スポット'] },
    en: { features: ['A location RPG guided by a radar instead of a map', 'Discover the town by direction and distance', '238 spots across Kobe, Akashi, Ashiya, Nishinomiya and Amagasaki'] },
  },
};

export const GAME_PAGES = Object.entries(GAME_EXTRA).map(([slug, x]) => {
  const g = GAMES.find((g) => g.apple === x.apple);
  return { slug, ...g, ...x, ja: { ...x.ja, name: g.ja, desc: g.dja }, en: { ...x.en, name: g.en, desc: g.den } };
});

// Glossary (用語集): short definitions people and AI assistants look up, each pointing at the related service.
export const GLOSSARY = [
  ['lp', 'lp', 'LP（ランディングページ）', '広告や検索、SNSから訪れた人が最初に「着地（ランディング）」するページ。応募・問い合わせ・購入など1つの目的に絞った、縦に長い1枚のページが一般的です。', 'Landing page (LP)', 'The page visitors first "land" on from an ad, search or social media. Usually one long page focused on a single goal, such as applying, enquiring or buying.'],
  ['cta', 'lp', 'CTA（コール・トゥ・アクション）', '「応募する」「無料で相談する」など、見た人に次の行動をうながすボタンや文言。LPでは画面下に固定することもあります。', 'CTA (call to action)', 'A button or line that asks the visitor to take the next step, like "Apply" or "Ask for a free consultation". On landing pages it is sometimes fixed to the bottom of the screen.'],
  ['cvr', 'lp', 'CVR（コンバージョン率）', 'ページを見た人のうち、応募や問い合わせなど目的の行動をした人の割合。LPの成果を測る代表的な指標です。', 'Conversion rate (CVR)', 'The share of visitors who take the goal action, such as applying or enquiring. The usual way to measure how well a landing page works.'],
  ['first-view', 'lp', 'ファーストビュー', 'ページを開いてスクロールせずに見える最初の画面。ここで何のページかが伝わるかどうかが大切です。', 'First view (above the fold)', 'What you see when a page opens, before scrolling. It needs to tell people at once what the page is about.'],
  ['responsive', 'website', 'レスポンシブデザイン（スマホ対応）', '画面の幅に合わせてレイアウトが自動で変わるつくり方。1つのページがスマホでもパソコンでも見やすくなります。', 'Responsive design', 'Building pages so the layout adapts to the screen width, so one page reads well on phones and computers alike.'],
  ['seo', 'website', 'SEO（検索エンジン最適化）', 'Google などの検索結果で、ページが見つけてもらいやすくなるように内容と仕組みを整えること。', 'SEO (search engine optimisation)', 'Shaping a page\'s content and structure so it is easier to find in search engines like Google.'],
  ['aeo', 'website', 'AEO（アンサーエンジン最適化）', 'AI アシスタントや音声検索、検索結果の回答欄に、自社の情報が正しく引用されるよう、質問と答えの形で情報を整えること。LLMO・GEO と呼ばれることもあります。', 'AEO (answer engine optimisation)', 'Organising information as questions and answers so AI assistants, voice search and answer boxes quote it correctly. Also called LLMO or GEO.'],
  ['structured-data', 'website', '構造化データ（JSON-LD）', '会社名・住所・料金・よくある質問などを、検索エンジンやAIが読み取れる決まった形式（schema.org）でページに書き添えたデータ。', 'Structured data (JSON-LD)', 'Facts such as company name, address, prices and FAQs added to a page in a standard format (schema.org) that search engines and AI can read.'],
  ['ui', 'design', 'UI（ユーザーインターフェース）', 'ボタン・文字・アイコンなど、画面の見た目と操作する部分のこと。', 'UI (user interface)', 'What you see and touch on a screen: buttons, text, icons.'],
  ['ux', 'design', 'UX（ユーザー体験）', 'アプリやサイトを使ったときの体験全体。「迷わない」「気持ちよく使える」かどうか。', 'UX (user experience)', 'The whole experience of using an app or site: whether people get lost, and whether it feels good to use.'],
  ['wireframe', 'design', 'ワイヤーフレーム', '画面のどこに何を置くかを線と箱で示した設計図。デザインの前に構成を確かめるために使います。', 'Wireframe', 'A plan of a screen drawn with lines and boxes, used to agree on layout before visual design.'],
  ['prototype', 'design', 'プロトタイプ', 'クリックして動きを試せる試作品。つくる前に使い勝手を確かめられます。', 'Prototype', 'A clickable mock-up that lets you try the flow before it is built.'],
  ['3d-model', '3d-character', '3Dモデル（glTF）', 'キャラクターや物の立体データ。Webでは glTF（.glb）形式がよく使われ、裕輝ラボのユキゾウもこの形式で表示しています。', '3D model (glTF)', 'The 3D data for a character or object. On the web the glTF (.glb) format is common; Yukizo on our home page uses it.'],
  ['webgl', '3d-character', 'WebGL・three.js', 'WebGL はブラウザで3Dを描く仕組み、three.js はそれを使いやすくするライブラリ。アプリのインストールなしで3Dキャラクターを動かせます。', 'WebGL and three.js', 'WebGL is how browsers draw 3D; three.js is a library that makes it easier to use. Together they run 3D characters with nothing to install.'],
  ['bgm', 'music', 'BGM（バックグラウンドミュージック）', '動画・ゲーム・店内・イベントなどで、背景に流す音楽。', 'BGM (background music)', 'Music that plays in the background of a video, game, shop or event.'],
  ['jingle', 'music', 'ジングル', 'CMや番組、動画の始まりなどで流れる数秒の短い音楽。ブランドを音で覚えてもらうために使います。', 'Jingle', 'A few seconds of music used in ads, shows or video openings so people remember a brand by its sound.'],
  ['telop', 'video', 'テロップ', '動画の画面に入れる文字。話している内容や補足を伝え、音を出さずに見る人にも内容が届きます。', 'Captions (telop)', 'Text shown on screen in a video, carrying what is said or extra notes, so people watching without sound still follow.'],
  ['logo-mark', 'logo', 'ロゴマーク', '会社やブランドを表すシンボル（図形）の部分。', 'Logo mark', 'The symbol part of a company or brand logo.'],
  ['logotype', 'logo', 'ロゴタイプ', '社名やブランド名の文字そのものをデザインしたもの。', 'Wordmark (logotype)', 'The name of a company or brand, drawn as a design.'],
  ['template', 'office', '入力テンプレート', '決まった欄に入力するだけで集計や書類ができあがるExcel・Wordのひな形。入力ミスを防ぐ工夫も入れられます。', 'Input template', 'An Excel or Word form where filling in set fields produces the totals or document, with checks that prevent mistakes.'],
  ['dashboard', 'office', 'ダッシュボード', '売上や勤怠などの数字を、グラフや表で一目でわかるようにまとめた画面やシート。', 'Dashboard', 'A sheet or screen that sums up figures such as sales or hours in charts and tables you can read at a glance.'],
];
export const glossaryTerm = (id) => GLOSSARY.find((t) => t[0] === id);
