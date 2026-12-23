// Static page generator for the SEO / AEO pages, run by tools/seo-plugin.js at build time (and on request in dev).
//
//   /services, /services/<slug>     what Yuki Lab makes, one page per service
//   /games, /games/<slug>           one page per game
//   /yukizo                         the mascot
//   /kobe                           Yuki Lab as a Kobe studio
//   /glossary                       用語集 (DefinedTermSet)
//   /faq                            every Q&A on the site in one place
//   …and the same under /en/… in English.
//
// Every page gets: its own title/description/canonical/hreflang/OG, JSON-LD (WebPage, BreadcrumbList, FAQPage and the
// page's own entity), an "in short" answer box marked speakable, a Markdown twin at <path>.md for AI agents, and a
// footer that links every page. The content lives in src/seo/content.js.
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { SITE, CONTACT_EMAIL, COMPANY, structuredData } from '../src/seo/schema.js';
import { SERVICE_PAGES, GAME_PAGES, GLOSSARY, PROCESS, UPDATED, glossaryTerm } from '../src/seo/content.js';

const LANGS = ['ja', 'en'];
const T = (l, ja, en) => (l === 'ja' ? ja : en);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pre = (l) => (l === 'en' ? '/en' : '');
const url = (l, p) => `${SITE}${pre(l)}${p}`;
const ORG = `${SITE}/#organization`;
const WEBSITE = `${SITE}/#website`;
const LAB = (l) => T(l, '裕輝ラボ', 'Yuki Lab');
const contact = (l) => `${pre(l) || ''}/#contact`.replace('/en/#', '/en#');
const svcBy = (slug) => SERVICE_PAGES.find((s) => s.slug === slug);
const gameBy = (slug) => GAME_PAGES.find((g) => g.slug === slug);
const svcPath = (s) => `/services/${s.slug}`;
const gamePath = (g) => `/games/${g.slug}`;

const ldTag = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

// ---------- shared pieces ----------

const faqHtml = (l, faq, id = 'h-faq', title) => `
  <section class="co-card" aria-labelledby="${id}">
    <h2 id="${id}">${esc(title ?? T(l, 'よくある質問', 'Frequently asked questions'))}</h2>
    <div class="faq-list">${faq.map(([q, a]) => `
      <details class="faq-item">
        <summary><span class="faq-q" aria-hidden="true">Q</span><span>${esc(q)}</span></summary>
        <div class="faq-a"><span class="faq-mark" aria-hidden="true">A</span><p>${esc(a)}</p></div>
      </details>`).join('')}
    </div>
  </section>`;

const faqNode = (l, pageUrl, faq) => faq.length && ({
  '@type': 'FAQPage',
  '@id': `${pageUrl}#faq`,
  inLanguage: l,
  isPartOf: { '@id': `${pageUrl}#webpage` },
  mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

const answerBox = (l, text) => `
  <section class="pg-answer" aria-labelledby="h-answer">
    <h2 id="h-answer">${T(l, 'ひとことで言うと', 'In short')}</h2>
    <p>${esc(text)}</p>
  </section>`;

const stepsHtml = (l) => `
  <section class="co-card" aria-labelledby="h-flow">
    <h2 id="h-flow">${T(l, 'ご依頼の流れ', 'How ordering works')}</h2>
    <ol class="rec-steps">${PROCESS[l].map(([h, p], i) => `<li><b>${String(i + 1).padStart(2, '0')} ${esc(h)}</b><span>${esc(p)}</span></li>`).join('')}</ol>
  </section>`;

const ctaHtml = (l, title, text) => `
  <section class="co-cta" aria-labelledby="h-contact">
    <h2 id="h-contact">${esc(title ?? T(l, '店長ユキゾウに相談する', 'Ask Yukizo, our manager'))}</h2>
    <p>${esc(text ?? T(l, '「まだぼんやり」でも大丈夫です。ご相談・お見積もりは無料です。', 'A rough idea is fine. Consultation and quotes are free.'))}</p>
    <p class="co-cta-btns"><a class="btn btn-gold btn-lg" href="${contact(l)}">${T(l, '相談フォームへ', 'Go to the contact form')}</a><a class="btn btn-ghost" href="mailto:${CONTACT_EMAIL}">${T(l, 'メールで送る', 'Send an email')}</a></p>
  </section>`;

// "Ask an AI about this page": opens ChatGPT / Claude / Perplexity / Google AI Mode with a neutral prompt about this URL.
const askAi = (l, pageUrl, topic) => {
  const q = encodeURIComponent(T(l, `${pageUrl} を読んで、${topic}について要点をわかりやすく教えてください。`, `Read ${pageUrl} and summarise the key points about ${topic}.`));
  const bots = [
    ['ChatGPT', `https://chatgpt.com/?q=${q}`],
    ['Claude', `https://claude.ai/new?q=${q}`],
    ['Perplexity', `https://www.perplexity.ai/search?q=${q}`],
    ['Google AI Mode', `https://www.google.com/search?udm=50&q=${q}`],
  ];
  return `
  <aside class="pg-ai" aria-labelledby="h-ai">
    <p id="h-ai">${T(l, 'このページのことを AI に聞いてみる', 'Ask an AI about this page')}</p>
    <ul>${bots.map(([n, h]) => `<li><a href="${esc(h)}" target="_blank" rel="noopener nofollow">${n}<span class="sr-only">${T(l, '（新しいタブで開きます）', ' (opens in a new tab)')}</span></a></li>`).join('')}</ul>
  </aside>`;
};

const crumbsHtml = (l, crumbs) => `
  <nav class="co-crumbs" aria-label="${T(l, 'パンくずリスト', 'Breadcrumb')}">
    <ol>${crumbs.map(([n, p], i) => (i === crumbs.length - 1 ? `<li aria-current="page">${esc(n)}</li>` : `<li><a href="${p === '/' ? pre(l) || '/' : pre(l) + p}">${esc(n)}</a></li>`)).join('')}</ol>
  </nav>`;
const crumbsNode = (l, pageUrl, crumbs) => ({
  '@type': 'BreadcrumbList',
  '@id': `${pageUrl}#breadcrumb`,
  itemListElement: crumbs.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: url(l, p || '/').replace(/\/en\/$/, '/en') })),
});

const linkCards = (items) => `<ul class="co-services">${items.map(([h, b, s]) => `<li><a href="${h}"><b>${esc(b)}</b><span>${esc(s)}</span></a></li>`).join('')}</ul>`;
const svcCards = (l, slugs) => linkCards(slugs.map(svcBy).map((s) => [`${pre(l)}${svcPath(s)}`, s[l].name, s[l].answer.split(/(?<=。)|(?<=\.\s)/)[0]]));
const gameCards = (l, list) => linkCards(list.map((g) => [`${pre(l)}${gamePath(g)}`, g[l].name, T(l, g.dja, g.den)]));

const storeLinks = (l, g) => `<span class="co-links"><a href="https://apps.apple.com/jp/app/id${g.apple}" target="_blank" rel="noopener">App Store</a><a href="https://play.google.com/store/apps/details?id=${g.play}" target="_blank" rel="noopener">Google Play</a>${g.web ? `<a href="${g.web}" target="_blank" rel="noopener">${T(l, 'ブラウザで遊ぶ', 'Play in your browser')}</a>` : ''}</span>`;

// ---------- page definitions ----------
// Each returns { path, title, desc, h1, eyebrow, crumbs, body, nodes, faq, topic, og }

function servicePage(s, l) {
  const c = s[l];
  const path = svcPath(s);
  const pageUrl = url(l, path);
  let extra = '';
  if (s.price) {
    extra += `
  <section class="co-card pg-price" aria-labelledby="h-price">
    <h2 id="h-price">${T(l, '料金', 'Price')}</h2>
    <p class="pg-price-label">${esc(c.priceLabel)}</p>
    <p class="pg-price-amount">${s.price.amount.toLocaleString('en-US')}<small>${esc(c.priceUnit)}</small></p>
    <ul class="co-dots">${c.priceList.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    <p class="pg-note">${esc(c.priceNote)}</p>
  </section>`;
  } else {
    extra += `
  <section class="co-card" aria-labelledby="h-price">
    <h2 id="h-price">${T(l, '料金', 'Price')}</h2>
    <p>${T(l, '内容・規模に合わせてお見積もりします。ご相談・お見積もりは無料です。まずは「こんなものがほしい」をお聞かせください。', 'Quoted per project, based on scope. Consultation and quotes are free, so start by telling us what you have in mind.')}</p>
    <p>${T(l, '1ページのWebページなら、<a href="/services/lp">採用・問い合わせLP制作（88,000円・税込）</a>のプランもあります。', 'If a single web page is enough, there is also the <a href="/en/services/lp">recruitment and enquiry landing page plan (88,000 JPY incl. tax)</a>.')}</p>
  </section>`;
  }
  if (s.works) {
    extra += `
  <section class="co-card" aria-labelledby="h-works">
    <h2 id="h-works">${T(l, 'LP制作例', 'Landing page examples')}</h2>
    <ul class="pg-works">
      <li><a href="/works/yuki-security-lp/" target="_blank" rel="noopener"><img src="/img/works/keibi-desktop.jpg" alt="${T(l, '警備会社の採用・問い合わせLPの画面', 'Screenshot of the security company recruitment page')}" width="1440" height="900" loading="lazy"><b>${T(l, '警備会社の採用・問い合わせLP（かっこいい系）', 'Security company hiring and enquiry page (cool)')}</b><span>${T(l, '黒とネオングリーンで「道を守る」力強さを。背景動画、スクロール演出、日本語/英語切り替え、電話・LINE・応募ボタンを画面下に固定。', 'Black and neon green for strength, with background video, scroll effects, a Japanese/English switch and call, LINE and apply buttons fixed to the bottom.')}</span></a></li>
      <li><a href="${pre(l) || '/'}"><img src="/img/works/yukilab-desktop.jpg" alt="${T(l, '裕輝ラボのサイトの画面', 'Screenshot of the Yuki Lab site')}" width="1440" height="900" loading="lazy"><b>${T(l, '裕輝ラボ ストア（かわいい系）', 'Yuki Lab Store (cute)')}</b><span>${T(l, 'お店のように売り場を歩けるサイト。3Dの店長ユキゾウが動いてご案内します。', 'A site you browse like a shop, with Yukizo the 3D manager as your guide.')}</span></a></li>
    </ul>
  </section>`;
  }
  if (s.gamesList) {
    extra += `
  <section class="co-card" aria-labelledby="h-games">
    <h2 id="h-games">${T(l, '裕輝ラボが配信中のゲーム', 'Games by Yuki Lab')}</h2>
    ${gameCards(l, GAME_PAGES)}
  </section>`;
  }
  if (s.record) {
    extra += `
  <section class="co-card" aria-labelledby="h-label">
    <h2 id="h-label">${T(l, '自社レーベル 裕輝レコード', 'Our own label, Yuki Record')}</h2>
    <p>${T(l, '裕輝レコード（ゆうきレコード／Yuki Record）は、裕輝ラボの音楽レーベルです。いっしょにつくった曲を、裕輝レコードからリリースできます。', 'Yuki Record (裕輝レコード) is Yuki Lab\'s music label. Songs we make together can be released on it.')}</p>
    <p class="co-links"><a href="/record">${T(l, '裕輝レコードについて', 'About Yuki Record (Japanese)')}</a><a href="https://www.tiktok.com/@yukirecord" target="_blank" rel="noopener">TikTok @yukirecord</a><a href="https://otohiraku.com/" target="_blank" rel="noopener">${T(l, 'オトヒラク', 'OTOHIRAKU')}</a></p>
  </section>`;
  }
  const terms = s.terms.map(glossaryTerm).filter(Boolean);
  const body = `
  ${answerBox(l, c.answer)}
  <section class="co-card" aria-labelledby="h-uses">
    <h2 id="h-uses">${T(l, 'こんなご相談をお受けしています', 'What people come to us for')}</h2>
    <ul class="pg-checks">${c.uses.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
  </section>
  <section class="co-card" aria-labelledby="h-items">
    <h2 id="h-items">${T(l, 'できること', 'What we make')}</h2>
    <ul class="pg-grid">${c.items.map(([h, p]) => `<li><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('')}</ul>
  </section>
  ${extra}
  <section class="co-card" aria-labelledby="h-why">
    <h2 id="h-why">${T(l, `${c.short}を裕輝ラボに頼む理由`, `Why choose Yuki Lab for ${c.short.toLowerCase()}`)}</h2>
    <ul class="pg-grid">${c.why.map(([h, p]) => `<li><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('')}</ul>
  </section>
  ${stepsHtml(l)}
  ${faqHtml(l, c.faq)}
  <section class="co-card" aria-labelledby="h-terms">
    <h2 id="h-terms">${T(l, '関連する用語', 'Related terms')}</h2>
    <ul class="pg-chips">${terms.map((t) => `<li><a href="${pre(l)}/glossary#term-${t[0]}">${esc(T(l, t[2], t[4]))}</a></li>`).join('')}</ul>
  </section>
  <section class="co-card" aria-labelledby="h-related">
    <h2 id="h-related">${T(l, 'あわせて相談されることが多い制作', 'Often ordered together')}</h2>
    ${svcCards(l, s.related)}
  </section>
  ${ctaHtml(l, T(l, `${c.short}を相談する`, `Talk to us about ${c.short.toLowerCase()}`))}`;
  const service = {
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: c.name,
    serviceType: c.short,
    description: c.answer,
    url: pageUrl,
    provider: { '@id': ORG },
    brand: { '@id': ORG },
    areaServed: [{ '@type': 'Country', name: 'Japan' }, { '@type': 'City', name: T(l, '神戸市', 'Kobe') }],
    availableChannel: { '@type': 'ServiceChannel', serviceUrl: `${SITE}${contact(l)}`, availableLanguage: ['Japanese', 'English'] },
    termsOfService: T(l, 'ご相談・お見積もり無料', 'Free consultation and quotes'),
    offers: s.price
      ? { '@type': 'Offer', name: c.priceLabel, price: String(s.price.amount), priceCurrency: 'JPY', priceSpecification: { '@type': 'PriceSpecification', price: String(s.price.amount), priceCurrency: 'JPY', valueAddedTaxIncluded: true }, availability: 'https://schema.org/InStock', seller: { '@id': ORG }, url: pageUrl }
      : { '@type': 'Offer', priceCurrency: 'JPY', description: T(l, 'お見積もり（ご相談・お見積もり無料）', 'Quoted per project (free consultation and quotes)'), seller: { '@id': ORG }, url: pageUrl },
    hasOfferCatalog: { '@type': 'OfferCatalog', name: c.name, itemListElement: c.items.map(([h, p]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: h, description: p } })) },
  };
  return {
    key: `services-${s.slug}`, path, title: c.title, desc: c.desc, h1: c.name, eyebrow: 'SERVICE',
    lead: c.lead, heroCta: true,
    crumbs: [[LAB(l), '/'], [T(l, 'サービス', 'Services'), '/services'], [c.name, path]],
    body, nodes: [service], faq: c.faq, topic: T(l, `裕輝ラボの${c.name}`, `Yuki Lab's ${c.name.toLowerCase()}`), mainEntity: `${pageUrl}#service`, ogText: c.short,
  };
}

function servicesHub(l) {
  const path = '/services';
  const pageUrl = url(l, path);
  const groups = [
    [T(l, 'Web', 'Web'), ['lp', 'website', '3d-character']],
    [T(l, 'ゲーム・アプリ', 'Games and apps'), ['game', 'app', 'security-app']],
    [T(l, '音楽・動画', 'Music and video'), ['music', 'video']],
    [T(l, 'デザイン・資料', 'Design and documents'), ['logo', 'design', 'office']],
  ];
  const faq = [
    [T(l, '裕輝ラボではどんな制作を頼めますか？', 'What can I order from Yuki Lab?'), T(l, `${SERVICE_PAGES.map((s) => s.ja.name).join('、')}をオーダーメイドでお受けしています。`, `${SERVICE_PAGES.map((s) => s.en.name).join(', ')}, all made to order.`)],
    [T(l, '料金が決まっているメニューはありますか？', 'Do any services have a fixed price?'), T(l, '採用・問い合わせLP制作が88,000円（税込）です。ほかの制作は内容に合わせてお見積もりします。ご相談・お見積もりは無料です。', 'The recruitment and enquiry landing page plan is 88,000 JPY including tax. Everything else is quoted per project, and consultation and quotes are free.')],
    [T(l, '複数の制作をまとめて頼めますか？', 'Can I order several things together?'), T(l, 'はい。LPと動画とBGM、アプリとロゴとUIデザインのように、まとめてご相談いただけます。', 'Yes. A landing page with its video and music, or an app with its logo and UI design, can all be handled together.')],
  ];
  const body = `
  ${answerBox(l, T(l, '裕輝ラボは、神戸の株式会社裕輝が運営するクリエイティブ部門です。LP・ホームページ、3Dキャラクター、ゲーム、アプリ、音楽、動画、ロゴ、デザイン、オフィス資料の11の制作を、ご相談無料・オーダーメイドでお受けしています。', 'Yuki Lab is the creative studio of Yuki Co., Ltd. in Kobe, Japan. It takes on eleven kinds of made-to-order work, from landing pages, websites and 3D mascots to games, apps, music, video, logos, design and Office documents, with free consultation.'))}
  ${groups.map(([g, slugs], i) => `
  <section class="co-card" aria-labelledby="h-g${i}">
    <h2 id="h-g${i}">${esc(g)}</h2>
    ${svcCards(l, slugs)}
  </section>`).join('')}
  ${stepsHtml(l)}
  ${faqHtml(l, faq)}
  ${ctaHtml(l)}`;
  return {
    key: 'services', path,
    title: T(l, 'サービス一覧｜LP・ホームページ・ゲーム・アプリ・音楽・動画・デザイン制作｜裕輝ラボ（神戸）', 'Services | Landing pages, websites, games, apps, music, video and design | Yuki Lab, Kobe'),
    desc: T(l, '神戸の裕輝ラボ（株式会社裕輝）の制作メニュー一覧。LP制作（88,000円税込）、ホームページ、3Dキャラクター、ゲーム、業務アプリ、セキュリティアプリ、音楽、動画、ロゴ、UI/UX・グラフィックデザイン、Excel・Word・PowerPoint資料。ご相談無料。', 'Everything Yuki Lab (Yuki Co., Ltd., Kobe) makes: landing pages (88,000 JPY incl. tax), websites, 3D mascots, games, business and security apps, music, video, logos, UI/UX and graphic design, and Office documents. Free consultation.'),
    h1: T(l, 'サービス一覧', 'Services'), eyebrow: 'SERVICES',
    lead: T(l, 'ほしいものを、オーダーメイドで。裕輝ラボの制作メニューです。気になるものを選んで、くわしい内容・料金・よくある質問をご覧ください。', 'Made to order, whatever you need. Pick a service to see what is included, prices and FAQs.'),
    heroCta: true,
    crumbs: [[LAB(l), '/'], [T(l, 'サービス', 'Services'), path]],
    body, faq, topic: T(l, '裕輝ラボのサービス', 'Yuki Lab\'s services'), ogText: T(l, 'サービス一覧', 'Services'),
    nodes: [{
      '@type': 'ItemList', '@id': `${pageUrl}#list`, name: T(l, '裕輝ラボのサービス', 'Yuki Lab services'), numberOfItems: SERVICE_PAGES.length,
      itemListElement: SERVICE_PAGES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: url(l, svcPath(s)), name: s[l].name })),
    }],
    mainEntity: `${pageUrl}#list`,
  };
}

function gamePage(g, l) {
  const c = g[l];
  const path = gamePath(g);
  const pageUrl = url(l, path);
  const name = c.name;
  const genre = g.genre.join(' / ');
  const faq = [
    [T(l, `${name}はどこで遊べますか？`, `Where can I play ${name}?`), T(l, `App Store（iPhone・iPad）と Google Play（Android）で配信しています。${g.web ? 'ブラウザでも試せます。' : ''}`, `On the App Store (iPhone and iPad) and Google Play (Android).${g.web ? ' You can also try it in the browser.' : ''}`)],
    [T(l, `${name}は無料ですか？`, `Is ${name} free?`), T(l, 'はい、無料で遊べます。', 'Yes, it is free to play.')],
    [T(l, `${name}はどこの会社がつくったゲームですか？`, `Who made ${name}?`), T(l, `神戸の株式会社裕輝が運営するクリエイティブ部門「裕輝ラボ（Yuki Lab）」が開発・配信しています。`, 'Yuki Lab (裕輝ラボ), the creative studio of Yuki Co., Ltd. in Kobe, Japan, developed and publishes it.')],
  ];
  const others = GAME_PAGES.filter((x) => x !== g);
  const body = `
  ${answerBox(l, T(l, `${name}（${g.en.name}）は、神戸の裕輝ラボが開発・配信している無料のゲームです。${c.desc}`, `${name} (${g.ja.name}) is a free game developed and published by Yuki Lab in Kobe, Japan. ${c.desc}`))}
  <section class="co-card" aria-labelledby="h-info">
    <h2 id="h-info">${T(l, 'ゲーム情報', 'Game info')}</h2>
    <dl class="co-table">
      <div><dt>${T(l, 'タイトル', 'Title')}</dt><dd>${esc(name)}<br><small>${esc(T(l, `英語表記：${g.en.name}`, `Japanese: ${g.ja.name}`))}</small></dd></div>
      <div><dt>${T(l, 'ジャンル', 'Genre')}</dt><dd>${esc(genre)}</dd></div>
      <div><dt>${T(l, '対応', 'Platforms')}</dt><dd>iOS（App Store）／Android（Google Play）${g.web ? T(l, '／ブラウザ', ' / web browser') : ''}</dd></div>
      <div><dt>${T(l, '価格', 'Price')}</dt><dd>${T(l, '無料', 'Free')}</dd></div>
      <div><dt>${T(l, '開発・配信', 'Developer')}</dt><dd><a href="${pre(l) || '/'}">${T(l, '裕輝ラボ', 'Yuki Lab')}</a>（<a href="/company">${T(l, COMPANY.ja, COMPANY.en)}</a>）</dd></div>
      <div><dt>${T(l, 'ダウンロード', 'Download')}</dt><dd>${storeLinks(l, g)}</dd></div>
    </dl>
  </section>
  ${g.img ? `<figure class="pg-shot"><img src="${g.img}" alt="${esc(T(l, `${name}のゲーム画面`, `${name} screenshot`))}" width="720" height="1558" loading="lazy"></figure>` : ''}
  <section class="co-card" aria-labelledby="h-feat">
    <h2 id="h-feat">${T(l, `${name}の特徴`, `About ${name}`)}</h2>
    ${c.hero ? `<p>${esc(c.hero)}</p>` : ''}
    <ul class="pg-checks">${c.features.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    <p class="pg-store">${storeLinks(l, g)}</p>
  </section>
  ${faqHtml(l, faq)}
  <section class="co-card" aria-labelledby="h-more">
    <h2 id="h-more">${T(l, 'ほかの裕輝ラボのゲーム', 'More games by Yuki Lab')}</h2>
    ${gameCards(l, others)}
  </section>
  ${ctaHtml(l, T(l, 'あなたのゲームも、裕輝ラボで。', 'Your game could be next.'), T(l, '販促用ミニゲーム、自社キャラクターのゲーム、研修用シミュレーションまで。ご相談は無料です。', 'Promo mini-games, games starring your characters, training sims and more. Consultation is free.'))}
  <p class="pg-more"><a href="${pre(l)}/services/game">${T(l, 'ゲーム制作サービスについて →', 'About our game development service →')}</a></p>`;
  const appNode = {
    '@type': ['VideoGame', 'MobileApplication'],
    '@id': `${pageUrl}#game`,
    name,
    alternateName: g[l === 'ja' ? 'en' : 'ja'].name,
    description: c.desc,
    genre: g.genre,
    gamePlatform: g.web ? ['iOS', 'Android', 'Web browser'] : ['iOS', 'Android'],
    operatingSystem: 'iOS, Android',
    applicationCategory: 'GameApplication',
    inLanguage: 'ja',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'JPY', availability: 'https://schema.org/InStock' },
    url: pageUrl,
    downloadUrl: [`https://apps.apple.com/jp/app/id${g.apple}`, `https://play.google.com/store/apps/details?id=${g.play}`],
    installUrl: `https://apps.apple.com/jp/app/id${g.apple}`,
    sameAs: [`https://apps.apple.com/jp/app/id${g.apple}`, `https://play.google.com/store/apps/details?id=${g.play}`, ...(g.web ? [g.web] : [])],
    ...(g.img ? { image: `${SITE}${g.img}`, screenshot: `${SITE}${g.img}` } : {}),
    ...(/ユキゾウ|Yukizo/.test(g.ja.name + g.en.name) || g.slug === 'yukizo-dash' ? { character: { '@id': `${SITE}/yukizo#yukizo` } } : {}),
    author: { '@id': ORG },
    publisher: { '@id': ORG },
    creator: { '@id': ORG },
  };
  return {
    key: `games-${g.slug}`, path,
    title: T(l, `${name}（${g.en.name}）｜無料ゲーム｜裕輝ラボ`, `${name} (${g.ja.name}) | Free game for iOS and Android | Yuki Lab`),
    desc: T(l, `${name}は神戸の裕輝ラボ（株式会社裕輝）が開発した無料ゲーム。${c.desc} App Store・Google Playで配信中。`, `${name} is a free game by Yuki Lab (Yuki Co., Ltd.) in Kobe, Japan. ${c.desc} Out now on the App Store and Google Play.`),
    h1: name, h1small: g[l === 'ja' ? 'en' : 'ja'].name, eyebrow: 'GAME',
    lead: c.desc,
    crumbs: [[LAB(l), '/'], [T(l, 'ゲーム', 'Games'), '/games'], [name, path]],
    body, nodes: [appNode], faq, topic: T(l, `ゲーム「${name}」`, `the game ${name}`), mainEntity: `${pageUrl}#game`, ogText: name,
    image: g.img,
  };
}

function gamesHub(l) {
  const path = '/games';
  const pageUrl = url(l, path);
  const faq = [
    [T(l, '裕輝ラボのゲームはどこで遊べますか？', 'Where can I play Yuki Lab\'s games?'), T(l, `${GAME_PAGES.map((g) => g.ja.name).join('、')}の${GAME_PAGES.length}本を、App Store と Google Play で無料配信しています。ユキゾウダッシュはブラウザでも試せます。`, `${GAME_PAGES.length} games are free on the App Store and Google Play: ${GAME_PAGES.map((g) => g.en.name).join(', ')}. Yukizo Dash can also be tried in the browser.`)],
    [T(l, '裕輝ラボにゲーム制作を頼めますか？', 'Can Yuki Lab make a game for me?'), T(l, 'はい。企画・キャラクター・開発まで、スマホゲームをまるごとお受けしています。ご相談は無料です。', 'Yes. We take on mobile games from concept and characters to development. Consultation is free.')],
  ];
  const body = `
  ${answerBox(l, T(l, `裕輝ラボは、${GAME_PAGES.length}本のゲームを App Store と Google Play で無料配信しています。ランゲーム、経営シミュレーション、採用シミュレーション、まちがい探し、カードバトル、読み合いバトル、位置情報RPGと、ジャンルはさまざまです。`, `Yuki Lab has ${GAME_PAGES.length} free games on the App Store and Google Play, from a runner and two simulation games to spot-the-difference, a card battler, a mind-reading battle and a location RPG.`))}
  <section class="co-card" aria-labelledby="h-list">
    <h2 id="h-list">${T(l, '配信中のゲーム', 'Out now')}</h2>
    <ul class="co-games">${GAME_PAGES.map((g) => `<li><b><a href="${pre(l)}${gamePath(g)}">${esc(g[l].name)}</a></b><span>${esc(T(l, g.dja, g.den))}</span>${storeLinks(l, g)}</li>`).join('')}</ul>
  </section>
  ${faqHtml(l, faq)}
  ${ctaHtml(l, T(l, 'あなたのゲームも、裕輝ラボで。', 'Your game could be next.'))}
  <p class="pg-more"><a href="${pre(l)}/services/game">${T(l, 'ゲーム制作サービスについて →', 'About our game development service →')}</a></p>`;
  return {
    key: 'games', path,
    title: T(l, '裕輝ラボのゲーム一覧｜ユキゾウダッシュほか無料ゲーム7本', 'Games by Yuki Lab | Yukizo Dash and 6 more free games'),
    desc: T(l, `神戸の裕輝ラボ（株式会社裕輝）が開発・配信する無料ゲーム${GAME_PAGES.length}本：${GAME_PAGES.map((g) => g.ja.name).join('、')}。App Store・Google Playで配信中。`, `${GAME_PAGES.length} free games by Yuki Lab (Yuki Co., Ltd.) in Kobe, Japan: ${GAME_PAGES.map((g) => g.en.name).join(', ')}. On the App Store and Google Play.`),
    h1: T(l, 'ゲーム一覧', 'Games'), eyebrow: 'GAMES',
    lead: T(l, '裕輝ラボが企画・開発して配信しているゲームです。ぜんぶ無料で遊べます。', 'Games planned, developed and released by Yuki Lab. All free to play.'),
    crumbs: [[LAB(l), '/'], [T(l, 'ゲーム', 'Games'), path]],
    body, faq, topic: T(l, '裕輝ラボのゲーム', 'Yuki Lab\'s games'), ogText: T(l, 'ゲーム一覧', 'Games'),
    nodes: [{
      '@type': 'ItemList', '@id': `${pageUrl}#list`, name: T(l, '裕輝ラボのゲーム', 'Games by Yuki Lab'), numberOfItems: GAME_PAGES.length,
      itemListElement: GAME_PAGES.map((g, i) => ({ '@type': 'ListItem', position: i + 1, url: url(l, gamePath(g)), name: g[l].name })),
    }],
    mainEntity: `${pageUrl}#list`,
  };
}

function yukizoPage(l) {
  const path = '/yukizo';
  const pageUrl = url(l, path);
  const starring = ['yukizo-dash', 'yukizo-interviewer', 'yukizo-spot-the-difference'].map(gameBy);
  const faq = [
    [T(l, 'ユキゾウとは誰ですか？', 'Who is Yukizo?'), T(l, 'ユキゾウは、裕輝ラボ（株式会社裕輝）のマスコットで、裕輝ラボ ストアの店長です。水色のゾウで、紺色の制服と制帽に金色の「Y」バッジをつけています。', 'Yukizo is the mascot of Yuki Lab (Yuki Co., Ltd.) and the manager of the Yuki Lab Store: a light-blue elephant in a navy uniform and officer\'s cap with a gold "Y" badge.')],
    [T(l, 'ユキゾウは何の動物ですか？', 'What animal is Yukizo?'), T(l, 'ゾウです。名前の「ゾウ」もそこから来ています。', 'An elephant. The "zo" in his name comes from ゾウ (zō), Japanese for elephant.')],
    [T(l, 'ユキゾウにはどこで会えますか？', 'Where can I meet Yukizo?'), T(l, '裕輝ラボのトップページ（yukilab.co）で3Dのユキゾウが動いています。ゲーム「ユキゾウダッシュ」「ユキゾウ面接官シミュレーター」「ユキゾウのまちがい探し」にも登場します。', 'He moves in 3D on the Yuki Lab home page (yukilab.co) and stars in the games Yukizo Dash, Yukizo the Interviewer and Yukizo\'s Spot the Difference.')],
    [T(l, 'ユキゾウのような3Dキャラクターをつくってもらえますか？', 'Can you make a 3D character like Yukizo for us?'), T(l, 'はい。裕輝ラボの「3Dキャラクター・Web演出」で、動いて反応する3Dマスコットをサイトに登場させられます。', 'Yes. Yuki Lab\'s 3D mascot service puts a character that moves and reacts on your website.')],
  ];
  const body = `
  ${answerBox(l, faq[0][1])}
  <section class="co-card" aria-labelledby="h-profile">
    <h2 id="h-profile">${T(l, 'プロフィール', 'Profile')}</h2>
    <dl class="co-table">
      <div><dt>${T(l, '名前', 'Name')}</dt><dd>${T(l, 'ユキゾウ<br><small>英語表記：Yukizo</small>', 'Yukizo<br><small>Japanese: ユキゾウ</small>')}</dd></div>
      <div><dt>${T(l, '役職', 'Role')}</dt><dd>${T(l, '裕輝ラボ ストア 店長', 'Store manager, Yuki Lab')}</dd></div>
      <div><dt>${T(l, '所属', 'Team')}</dt><dd>${T(l, '株式会社裕輝（Yuki Security）', 'Yuki Co., Ltd. (Yuki Security)')}</dd></div>
      <div><dt>${T(l, 'すがた', 'Looks')}</dt><dd>${T(l, '水色のゾウ。紺色の制服と制帽', 'A light-blue elephant in a navy uniform and cap')}</dd></div>
      <div><dt>${T(l, 'トレードマーク', 'Trademark')}</dt><dd>${T(l, '金色の「Y」バッジと制帽', 'The gold "Y" badge and officer\'s cap')}</dd></div>
      <div><dt>${T(l, 'とくい', 'Good at')}</dt><dd>${T(l, 'ご案内・パトロール・敬礼', 'Showing you around, patrols, salutes')}</dd></div>
      <div><dt>${T(l, '口ぐせ', 'Catchphrase')}</dt><dd>${T(l, '「〜だゾウ！」', 'Ends his sentences with "-zō!"')}</dd></div>
    </dl>
    <blockquote class="pg-quote">${T(l, '「街の安心を守るのが警備のお仕事。お客さまの『こんなのつくりたい』を守って、かたちにするのが、ぼくのお仕事だゾウ！」', '"Keeping the town safe is what security is all about. Taking good care of your ideas and making them real: that\'s my job!"')}</blockquote>
  </section>
  <section class="co-card" aria-labelledby="h-3d">
    <h2 id="h-3d">${T(l, '3Dのユキゾウ', 'Yukizo in 3D')}</h2>
    <p>${T(l, 'トップページのユキゾウは、裕輝ラボが3Dモデルからつくり、three.js（WebGL）でブラウザの中で動かしています。目線でカーソルを追いかけ、ボタンひとつで敬礼もします。', 'The Yukizo on our home page was modelled in 3D by Yuki Lab and runs in the browser with three.js (WebGL). His eyes follow your cursor, and he salutes at the press of a button.')}</p>
    <p class="co-links"><a href="${pre(l) || '/'}">${T(l, 'トップページで会う', 'Meet him on the home page')}</a><a href="${pre(l)}/services/3d-character">${T(l, '3Dキャラクター制作について', 'About our 3D mascots')}</a></p>
  </section>
  <section class="co-card" aria-labelledby="h-star">
    <h2 id="h-star">${T(l, 'ユキゾウが登場するゲーム', 'Games starring Yukizo')}</h2>
    ${gameCards(l, starring)}
  </section>
  ${faqHtml(l, faq)}
  ${ctaHtml(l)}`;
  return {
    key: 'yukizo', path,
    title: T(l, 'ユキゾウ（Yukizo）｜裕輝ラボの店長・ゾウのマスコット', 'Yukizo (ユキゾウ) | The elephant mascot and store manager of Yuki Lab'),
    desc: T(l, 'ユキゾウは裕輝ラボ（株式会社裕輝）のマスコットで、裕輝ラボ ストアの店長。水色のゾウで、紺の制服に金色の「Y」バッジ。トップページで3Dで動き、ゲーム「ユキゾウダッシュ」などにも登場します。', 'Yukizo is the mascot of Yuki Lab (Yuki Co., Ltd.) and manager of the Yuki Lab Store: a light-blue elephant in a navy uniform with a gold "Y" badge. He moves in 3D on our home page and stars in games such as Yukizo Dash.'),
    h1: T(l, 'ユキゾウ', 'Yukizo'), h1small: T(l, '裕輝ラボ ストア 店長', 'Store manager of Yuki Lab'), eyebrow: T(l, 'MEET THE MANAGER', 'MEET THE MANAGER'),
    lead: T(l, '裕輝ラボの案内役、ゾウの店長ユキゾウです。売り場のご案内から、ご相談の受付まで、なんでもお任せください。', 'Yukizo the elephant, Yuki Lab\'s guide. From showing you around the aisles to taking your request, he is here to help.'),
    crumbs: [[LAB(l), '/'], [T(l, 'ユキゾウ', 'Yukizo'), path]],
    body, faq, topic: T(l, '裕輝ラボのマスコット ユキゾウ', 'Yukizo, Yuki Lab\'s mascot'), ogText: T(l, 'ユキゾウ', 'Yukizo'),
    nodes: [{
      '@type': 'Thing', '@id': `${SITE}/yukizo#yukizo`,
      name: T(l, 'ユキゾウ', 'Yukizo'), alternateName: [T(l, 'Yukizo', 'ユキゾウ'), T(l, '店長ユキゾウ', 'Yukizo the store manager')],
      description: faq[0][1], image: `${SITE}/img/og.jpg`, url: pageUrl,
      subjectOf: starring.map((g) => ({ '@type': 'VideoGame', name: g[l].name, url: url(l, gamePath(g)) })),
    }],
    mainEntity: `${SITE}/yukizo#yukizo`,
  };
}

function kobePage(l) {
  const path = '/kobe';
  const pageUrl = url(l, path);
  const faq = [
    [T(l, '神戸でゲームやアプリ、ホームページをつくれる会社はありますか？', 'Is there a studio in Kobe that makes games, apps and websites?'), T(l, '裕輝ラボは、兵庫県神戸市東灘区の株式会社裕輝が運営するクリエイティブ部門で、ゲーム・LP・ホームページ・アプリ・音楽・動画・デザイン・資料をオーダーメイドで制作しています。', 'Yuki Lab, the creative studio of Yuki Co., Ltd. in Higashinada-ku, Kobe, makes games, landing pages, websites, apps, music, video, design and documents to order.')],
    [T(l, '裕輝ラボは神戸のどこにありますか？', 'Where in Kobe is Yuki Lab?'), T(l, '運営会社の株式会社裕輝は、〒658-0052 兵庫県神戸市東灘区住吉東町1丁目2-18 にあります。', 'Its operating company, Yuki Co., Ltd., is at 1-2-18 Sumiyoshi-higashimachi, Higashinada-ku, Kobe, Hyogo 658-0052, Japan.')],
    [T(l, '神戸・兵庫以外からも依頼できますか？', 'Can I order from outside Kobe and Hyogo?'), T(l, 'はい。ご相談はメールでお受けしているので、全国どこからでもご依頼いただけます。', 'Yes. We work by email, so clients anywhere in Japan, or beyond, are welcome.')],
  ];
  const body = `
  ${answerBox(l, faq[0][1])}
  <section class="co-card" aria-labelledby="h-where">
    <h2 id="h-where">${T(l, '所在地', 'Where we are')}</h2>
    <dl class="co-table">
      <div><dt>${T(l, '運営会社', 'Company')}</dt><dd>${T(l, '株式会社裕輝（ユウキ）', 'Yuki Co., Ltd. (株式会社裕輝)')}<br><small>${T(l, '法人番号', 'Corporate number')} ${COMPANY.corporateNumber}</small></dd></div>
      <div><dt>${T(l, '住所', 'Address')}</dt><dd>${T(l, '〒658-0052 兵庫県神戸市東灘区住吉東町1丁目2-18', '1-2-18 Sumiyoshi-higashimachi, Higashinada-ku, Kobe, Hyogo 658-0052, Japan')}<br><a href="https://www.google.com/maps/search/?api=1&amp;query=%E5%85%B5%E5%BA%AB%E7%9C%8C%E7%A5%9E%E6%88%B8%E5%B8%82%E6%9D%B1%E7%81%98%E5%8C%BA%E4%BD%8F%E5%90%89%E6%9D%B1%E7%94%BA1%E4%B8%81%E7%9B%AE2-18" target="_blank" rel="noopener">${T(l, 'Google マップで見る', 'Open in Google Maps')}</a></dd></div>
      <div><dt>${T(l, '対応エリア', 'Area')}</dt><dd>${T(l, '神戸・兵庫をはじめ全国（ご相談はメールで承ります）', 'Kobe, Hyogo and all of Japan (we work by email)')}</dd></div>
    </dl>
  </section>
  <section class="co-card" aria-labelledby="h-local">
    <h2 id="h-local">${T(l, '神戸から生まれた作品', 'Made in Kobe')}</h2>
    <ul class="pg-grid">
      <li><h3><a href="${pre(l)}/games/yukizo-dash">${T(l, 'ユキゾウダッシュ', 'Yukizo Dash')}</a></h3><p>${T(l, '神戸の地下鉄がモデルの駅が登場する、ユキゾウの2Dランゲーム。', 'Yukizo\'s 2D runner, with stations modelled on Kobe\'s subway.')}</p></li>
      <li><h3><a href="${pre(l)}/games/radar-quest">${T(l, 'レーダークエスト', 'Radar Quest')}</a></h3><p>${T(l, '神戸・明石・芦屋・西宮・尼崎の238スポットを、実際に歩いてめぐる位置情報RPG。', 'A location RPG you play by walking to 238 spots across Kobe, Akashi, Ashiya, Nishinomiya and Amagasaki.')}</p></li>
      <li><h3><a href="https://yuki-security.com/" target="_blank" rel="noopener">Yuki Security</a></h3><p>${T(l, '同じ株式会社裕輝が運営する警備ブランド。神戸を中心に交通誘導警備・イベント警備を行っています。', 'The security brand of the same company, doing traffic and event guarding mainly around Kobe.')}</p></li>
    </ul>
  </section>
  <section class="co-card" aria-labelledby="h-svc">
    <h2 id="h-svc">${T(l, '神戸の裕輝ラボでできること', 'What Yuki Lab makes')}</h2>
    ${svcCards(l, SERVICE_PAGES.map((s) => s.slug))}
  </section>
  ${faqHtml(l, faq)}
  ${ctaHtml(l)}`;
  return {
    key: 'kobe', path,
    title: T(l, '神戸の制作会社 裕輝ラボ｜ゲーム・LP・ホームページ・アプリ制作｜兵庫県神戸市東灘区', 'Yuki Lab, a creative studio in Kobe | Games, websites and apps | Higashinada, Kobe, Japan'),
    desc: T(l, '神戸でゲーム・LP・ホームページ・アプリ・音楽・動画・デザインを頼むなら、神戸市東灘区の株式会社裕輝が運営する裕輝ラボへ。神戸の地下鉄が舞台のゲームや、兵庫5市を歩く位置情報RPGも制作。全国対応・ご相談無料。', 'Yuki Lab is a creative studio run by Yuki Co., Ltd. in Higashinada, Kobe, Japan, making games, landing pages, websites, apps, music, video and design, including games set in Kobe. Clients anywhere welcome. Free consultation.'),
    h1: T(l, '神戸の制作会社 裕輝ラボ', 'A creative studio in Kobe'), h1small: T(l, '兵庫県神戸市東灘区・株式会社裕輝', 'Yuki Lab · Higashinada, Kobe · Yuki Co., Ltd.'), eyebrow: 'KOBE',
    lead: T(l, '裕輝ラボは、神戸市東灘区の株式会社裕輝が運営するクリエイティブ部門です。神戸の街を舞台にしたゲームもつくっています。もちろん、全国どこからのご依頼も歓迎です。', 'Yuki Lab is the creative studio of Yuki Co., Ltd. in Higashinada, Kobe. We even make games set in Kobe, and clients from anywhere are welcome.'),
    heroCta: true,
    crumbs: [[LAB(l), '/'], [T(l, '神戸の制作会社', 'Kobe'), path]],
    body, faq, topic: T(l, '神戸の制作会社 裕輝ラボ', 'Yuki Lab, a studio in Kobe'), ogText: T(l, '神戸の制作会社', 'Kobe studio'),
    nodes: [{ '@type': 'Place', '@id': `${pageUrl}#place`, name: T(l, '神戸市東灘区', 'Higashinada-ku, Kobe'), address: structuredData(l)['@graph'][0].address, containedInPlace: { '@type': 'City', name: T(l, '神戸市', 'Kobe') } }],
    mainEntity: ORG, contentLocation: `${pageUrl}#place`,
  };
}

function glossaryPage(l) {
  const path = '/glossary';
  const pageUrl = url(l, path);
  const body = `
  ${answerBox(l, T(l, 'LP・SEO・AEO・UI/UX・BGM など、制作のご相談でよく出てくる言葉を、裕輝ラボがやさしく解説した用語集です。', 'A plain-language glossary of words that come up when ordering web, app, music, video and design work, from LP and SEO to UI/UX and BGM.'))}
  <section class="co-card" aria-labelledby="h-terms">
    <h2 id="h-terms">${T(l, '用語一覧', 'Terms')}</h2>
    <dl class="pg-terms">${GLOSSARY.map(([id, svc, ja, dja, en, den]) => `
      <div id="term-${id}"><dt>${esc(T(l, ja, en))}</dt><dd><p>${esc(T(l, dja, den))}</p><a href="${pre(l)}/services/${svc}">${esc(T(l, `関連：${svcBy(svc).ja.name}`, `Related: ${svcBy(svc).en.name}`))} →</a></dd></div>`).join('')}
    </dl>
  </section>
  ${ctaHtml(l)}`;
  return {
    key: 'glossary', path,
    title: T(l, '用語集｜LP・SEO・AEO・UI/UX・BGMとは？｜裕輝ラボ', 'Glossary | What are LP, SEO, AEO, UI/UX and BGM? | Yuki Lab'),
    desc: T(l, 'LP（ランディングページ）、CTA、CVR、レスポンシブデザイン、SEO、AEO、構造化データ、UI/UX、ワイヤーフレーム、3Dモデル、BGM、ジングル、テロップ、ロゴマークなど、制作でよく使う言葉を裕輝ラボがやさしく解説。', 'Plain-language definitions of landing page, CTA, conversion rate, responsive design, SEO, AEO, structured data, UI/UX, wireframes, 3D models, BGM, jingles, captions, logo marks and more, from Yuki Lab.'),
    h1: T(l, '用語集', 'Glossary'), eyebrow: 'GLOSSARY',
    lead: T(l, '「LPって何？」「UIとUXの違いは？」制作のご相談でよく出てくる言葉をまとめました。', '"What is an LP?" "How is UI different from UX?" The words that come up most when ordering creative work.'),
    crumbs: [[LAB(l), '/'], [T(l, '用語集', 'Glossary'), path]],
    body, faq: [], topic: T(l, '制作の用語', 'creative-work terms'), ogText: T(l, '用語集', 'Glossary'),
    nodes: [{
      '@type': 'DefinedTermSet', '@id': `${pageUrl}#terms`, name: T(l, '裕輝ラボの用語集', 'Yuki Lab glossary'), inLanguage: l,
      hasDefinedTerm: GLOSSARY.map(([id, svc, ja, dja, en, den]) => ({ '@type': 'DefinedTerm', '@id': `${pageUrl}#term-${id}`, name: T(l, ja, en), description: T(l, dja, den), url: `${pageUrl}#term-${id}`, inDefinedTermSet: { '@id': `${pageUrl}#terms` } })),
    }],
    mainEntity: `${pageUrl}#terms`,
  };
}

function faqHub(l, extraFaqs) {
  const path = '/faq';
  const groups = [
    [T(l, '裕輝ラボについて', 'About Yuki Lab'), extraFaqs.home ?? [], pre(l) + '/#faq'],
    ...SERVICE_PAGES.map((s) => [s[l].name, s[l].faq, `${pre(l)}${svcPath(s)}`]),
    [T(l, 'ユキゾウ', 'Yukizo'), yukizoPage(l).faq, `${pre(l)}/yukizo`],
    ...(l === 'ja' && extraFaqs.record?.length ? [['裕輝レコード', extraFaqs.record, '/record']] : []),
  ].filter(([, f]) => f.length);
  const all = groups.flatMap(([, f]) => f);
  const seen = new Set();
  const unique = all.filter(([q]) => (seen.has(q) ? false : seen.add(q)));
  const body = `
  ${answerBox(l, T(l, `裕輝ラボに寄せられる質問と答えを、${unique.length}問まとめました。料金（LP制作は88,000円・税込）、納期、依頼の流れ、各サービス、ゲーム、ユキゾウについて。`, `${unique.length} questions and answers about Yuki Lab in one place: prices (the landing page plan is 88,000 JPY incl. tax), timings, how ordering works, each service, our games and Yukizo.`))}
  <nav class="co-card pg-toc" aria-labelledby="h-toc"><h2 id="h-toc">${T(l, '目次', 'Contents')}</h2><ul class="pg-chips">${groups.map(([g], i) => `<li><a href="#faq-${i}">${esc(g)}</a></li>`).join('')}</ul></nav>
  ${groups.map(([g, f, link], i) => faqHtml(l, f, `faq-${i}`, g).replace('</section>', `<p class="pg-more"><a href="${link}">${T(l, 'くわしく見る →', 'More →')}</a></p></section>`)).join('')}
  ${ctaHtml(l, T(l, 'ほかに聞きたいことがあれば', 'Still have a question?'), T(l, '店長ユキゾウがお答えします。ご相談は無料です。', 'Ask Yukizo. Consultation is free.'))}`;
  return {
    key: 'faq', path,
    title: T(l, 'よくある質問（FAQ）｜料金・納期・依頼の流れ｜裕輝ラボ', 'FAQ | Prices, timings and how to order | Yuki Lab'),
    desc: T(l, `裕輝ラボ（株式会社裕輝）のよくある質問${unique.length}問。LP制作の料金（88,000円税込）と納期、依頼の流れ、ゲーム・アプリ・音楽・動画・デザインの制作、ユキゾウについて。`, `${unique.length} frequently asked questions about Yuki Lab (Yuki Co., Ltd.): landing page price (88,000 JPY incl. tax) and timing, how to order, games, apps, music, video, design and Yukizo.`),
    h1: T(l, 'よくある質問', 'Frequently asked questions'), eyebrow: 'FAQ',
    lead: T(l, '料金、納期、依頼の流れから、各サービス、ゲーム、ユキゾウのことまで。', 'Prices, timings, how ordering works, each service, our games and Yukizo.'),
    crumbs: [[LAB(l), '/'], [T(l, 'よくある質問', 'FAQ'), path]],
    body, faq: unique, topic: T(l, '裕輝ラボのよくある質問', 'Yuki Lab FAQs'), ogText: T(l, 'よくある質問', 'FAQ'),
    nodes: [], mainEntity: null,
  };
}

// ---------- shell ----------

function footerHtml(l) {
  const col = (h, items) => `<div><p class="pg-foot-h">${esc(h)}</p><ul>${items.map(([href, t]) => `<li><a href="${href}">${esc(t)}</a></li>`).join('')}</ul></div>`;
  return `
<footer class="pg-foot">
  <div class="pg-foot-cols">
    ${col(T(l, 'サービス', 'Services'), [[`${pre(l)}/services`, T(l, 'サービス一覧', 'All services')], ...SERVICE_PAGES.map((s) => [`${pre(l)}${svcPath(s)}`, s[l].short])])}
    ${col(T(l, 'ゲーム', 'Games'), [[`${pre(l)}/games`, T(l, 'ゲーム一覧', 'All games')], ...GAME_PAGES.map((g) => [`${pre(l)}${gamePath(g)}`, g[l].name])])}
    ${col(T(l, '裕輝ラボ', 'Yuki Lab'), [[pre(l) || '/', T(l, 'トップ', 'Home')], ['/company', T(l, '会社概要', 'Company profile (JA)')], ['/record', T(l, '裕輝レコード', 'Yuki Record (JA)')], [`${pre(l)}/yukizo`, T(l, '店長ユキゾウ', 'Yukizo')], [`${pre(l)}/kobe`, T(l, '神戸の制作会社', 'Kobe studio')], [`${pre(l)}/faq`, T(l, 'よくある質問', 'FAQ')], [`${pre(l)}/glossary`, T(l, '用語集', 'Glossary')], [contact(l), T(l, 'お問い合わせ', 'Contact')]])}
  </div>
  <p class="pg-foot-meta">${T(l, '運営：<a href="/company">株式会社裕輝</a>（法人番号 5140001128433）・兵庫県神戸市東灘区', 'Operated by <a href="/company">Yuki Co., Ltd.</a> (corporate number 5140001128433), Higashinada, Kobe, Japan')}・<a href="/llms.txt">llms.txt</a>・<a href="/sitemap.xml">sitemap</a>・<a href="/feed.xml">feed</a></p>
  <small>© 2026 ${T(l, '裕輝ラボ（株式会社裕輝）', 'Yuki Lab (Yuki Co., Ltd.)')}. All rights reserved.</small>
</footer>`;
}

function ogImage(key, publicDir) {
  return publicDir && existsSync(resolve(publicDir, 'img/og', `${key}.jpg`)) ? `${SITE}/img/og/${key}.jpg` : `${SITE}/img/og.jpg`;
}

function shell(p, l, { css, publicDir }) {
  const self = url(l, p.path);
  const alt = { ja: url('ja', p.path), en: url('en', p.path) };
  const og = ogImage(p.key, publicDir);
  const lab = structuredData(l)['@graph'].filter((n) => [ORG, WEBSITE].includes(n['@id']));
  const webpage = {
    '@type': p.key === 'faq' ? 'FAQPage' : p.key.startsWith('services') || p.key === 'games' ? 'CollectionPage' : p.key === 'yukizo' || p.key === 'kobe' ? 'AboutPage' : 'WebPage',
    '@id': `${self}#webpage`, url: self, name: p.title, description: p.desc, inLanguage: l,
    isPartOf: { '@id': WEBSITE }, publisher: { '@id': ORG }, about: { '@id': p.mainEntity || ORG },
    ...(p.mainEntity ? { mainEntity: { '@id': p.mainEntity } } : {}),
    ...(p.contentLocation ? { contentLocation: { '@id': p.contentLocation } } : {}),
    breadcrumb: { '@id': `${self}#breadcrumb` },
    primaryImageOfPage: { '@type': 'ImageObject', url: og, width: 1200, height: 630 },
    dateModified: UPDATED,
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.pg-answer p', 'h1'] },
    potentialAction: { '@type': 'CommunicateAction', name: T(l, '裕輝ラボに相談する', 'Contact Yuki Lab'), target: `${SITE}${contact(l)}` },
  };
  if (p.key.startsWith('services-')) webpage['@type'] = 'WebPage';
  const faqN = p.key === 'faq' ? null : faqNode(l, self, p.faq);
  if (p.key === 'faq') Object.assign(webpage, { mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  const graph = { '@context': 'https://schema.org', '@graph': [...lab, webpage, crumbsNode(l, self, p.crumbs), ...p.nodes, ...(faqN ? [faqN] : [])] };
  const navLinks = [['/services', T(l, 'サービス', 'Services')], ['/games', T(l, 'ゲーム', 'Games')], ['/faq', T(l, 'よくある質問', 'FAQ')]];
  return `<!DOCTYPE html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<!-- Generated by tools/pages.js from src/seo/content.js. Edit those, not the built file. -->
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<meta name="author" content="${T(l, '裕輝ラボ（株式会社裕輝）', 'Yuki Lab (Yuki Co., Ltd.)')}">
<meta name="theme-color" content="#1b2a63">
<link rel="canonical" href="${self}">
<link rel="alternate" hreflang="ja" href="${alt.ja}">
<link rel="alternate" hreflang="en" href="${alt.en}">
<link rel="alternate" hreflang="x-default" href="${alt.ja}">
<link rel="alternate" type="text/markdown" href="${pre(l)}${p.path}.md" title="Markdown">
<link rel="alternate" type="application/atom+xml" href="/feed.xml" title="${T(l, '裕輝ラボ 更新情報', 'Yuki Lab updates')}">
<meta property="og:site_name" content="${T(l, '裕輝ラボ（Yuki Lab）', 'Yuki Lab (裕輝ラボ)')}">
<meta property="og:type" content="website">
<meta property="og:url" content="${self}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:locale" content="${T(l, 'ja_JP', 'en_US')}">
<meta property="og:locale:alternate" content="${T(l, 'en_US', 'ja_JP')}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(`${p.h1}｜${LAB(l)}`)}">
<meta property="article:modified_time" content="${UPDATED}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(p.title)}">
<meta name="twitter:description" content="${esc(p.desc)}">
<meta name="twitter:image" content="${og}">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@500;700;800&family=Noto+Sans+JP:wght@400;500;700&display=swap">
${css.map((h) => `<link rel="stylesheet" href="${h}">`).join('\n')}
${ldTag(graph)}
</head>
<body class="co pg">
<a class="skip" href="#main">${T(l, '本文へスキップ', 'Skip to content')}</a>
<header class="co-nav">
  <a class="brand" href="${pre(l) || '/'}" aria-label="${T(l, '裕輝ラボ Yuki Lab トップへ', 'Yuki Lab home')}">
    <span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M14 14h11l7 12 7-12h11L37 34v16H27V34z"/></svg></span>
    <span class="brand-text"><strong>Yuki Lab</strong><small>裕輝ラボ</small></span>
  </a>
  <nav class="pg-nav" aria-label="${T(l, 'メニュー', 'Menu')}">${navLinks.map(([h, t]) => `<a href="${pre(l)}${h}">${t}</a>`).join('')}<a class="pg-lang" href="${pre(l === 'ja' ? 'en' : 'ja')}${p.path}" hreflang="${l === 'ja' ? 'en' : 'ja'}" lang="${l === 'ja' ? 'en' : 'ja'}">${l === 'ja' ? 'English' : '日本語'}</a></nav>
  <a class="btn btn-gold btn-sm" href="${contact(l)}">${T(l, 'ご相談', 'Contact')}</a>
</header>
<main id="main">
  ${crumbsHtml(l, p.crumbs)}
  <header class="co-hero">
    <p class="eyebrow">${esc(p.eyebrow)}</p>
    <h1>${esc(p.h1)}${p.h1small ? `<small>${esc(p.h1small)}</small>` : ''}</h1>
    <p class="co-lead">${esc(p.lead)}</p>
    ${p.heroCta ? `<p class="rec-cta"><a class="btn btn-gold" href="${contact(l)}">${T(l, '無料で相談する', 'Free consultation')}</a><a class="btn btn-ghost" href="${pre(l)}/faq">${T(l, 'よくある質問', 'FAQ')}</a></p>` : ''}
    <p class="pg-updated">${T(l, '最終更新', 'Updated')}: <time datetime="${UPDATED}">${UPDATED}</time> · ${T(l, '裕輝ラボ編集部', 'Yuki Lab team')}</p>
  </header>
  ${p.body}
  ${askAi(l, self, p.topic)}
</main>
${footerHtml(l)}
</body>
</html>
`;
}

// ---------- Markdown twin ----------

/** Turns a generated page's <main> into Markdown for AI agents (pages are built from simple, known markup). */
export function toMarkdown(html, pageUrl) {
  const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '';
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  let m = html.match(/<main id="main">([\s\S]*?)<\/main>/)?.[1] ?? '';
  const dec = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  m = m
    .replace(/<nav class="co-crumbs"[\s\S]*?<\/nav>/, '')
    .replace(/<aside class="pg-ai"[\s\S]*?<\/aside>/, '')
    .replace(/<p class="(eyebrow|rec-cta)"[\s\S]*?<\/p>/g, '')
    .replace(/<span class="(faq-q|faq-mark|sr-only)"[^>]*>[\s\S]*?<\/span>/g, '')
    .replace(/<summary[^>]*>([\s\S]*?)<\/summary>/g, '\n\n### Q. $1\n\n')
    .replace(/<h1[^>]*>([\s\S]*?)<small>([\s\S]*?)<\/small><\/h1>/g, '\n\n# $1（$2）\n\n')
    .replace(/<h([1-4])[^>]*>([\s\S]*?)<\/h\1>/g, (_, n, t) => `\n\n${'#'.repeat(+n)} ${t}\n\n`)
    .replace(/<dt[^>]*>([\s\S]*?)<\/dt>\s*<dd[^>]*>([\s\S]*?)<\/dd>/g, '\n- **$1**: $2')
    .replace(/<li[^>]*>/g, '\n- ')
    .replace(/<br\s*\/?>/g, ' ')
    .replace(/<img [^>]*alt="([^"]*)"[^>]*src="([^"]*)"[^>]*>|<img [^>]*src="([^"]*)"[^>]*alt="([^"]*)"[^>]*>/g, (_, a1, s1, s2, a2) => `![${a1 ?? a2}](${SITE}${s1 ?? s2})`)
    .replace(/<a [^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (_, h, t) => `[${t.replace(/<[^>]+>/g, '').trim()}](${h.startsWith('/') ? SITE + h : h})`)
    .replace(/<\/(p|section|div|ul|ol|dl|blockquote|figure|header)>/g, '\n\n')
    .replace(/<blockquote[^>]*>/g, '\n> ')
    .replace(/<b>([\s\S]*?)<\/b>/g, '**$1**')
    .replace(/<[^>]+>/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n /g, '\n')
    .replace(/\n{3,}/g, '\n\n');
  return `---\ntitle: ${dec(title)}\ndescription: ${dec(desc)}\nurl: ${pageUrl}\nupdated: ${UPDATED}\n---\n\n${dec(m).trim()}\n`;
}

// ---------- public API ----------

/** Every generated page in both languages: [{ lang, path, file, url, html, md, title, desc, key }] */
export function buildPages({ css, publicDir, homeFaq = {}, recordFaq = [] }) {
  const out = [];
  for (const l of LANGS) {
    const defs = [
      servicesHub(l), ...SERVICE_PAGES.map((s) => servicePage(s, l)),
      gamesHub(l), ...GAME_PAGES.map((g) => gamePage(g, l)),
      yukizoPage(l), kobePage(l), glossaryPage(l),
      faqHub(l, { home: homeFaq[l] ?? [], record: recordFaq }),
    ];
    for (const p of defs) {
      const html = shell(p, l, { css, publicDir });
      const pageUrl = url(l, p.path);
      out.push({ lang: l, key: p.key, path: `${pre(l)}${p.path}`, file: `${pre(l).slice(1)}${pre(l) ? '/' : ''}${p.path.slice(1)}.html`, url: pageUrl, html, md: toMarkdown(html, pageUrl), title: p.title, desc: p.desc, ogText: p.ogText, h1: p.h1 });
    }
  }
  return out;
}

/** Static pages that exist outside this generator (for the sitemap, feed and llms.txt). */
export const STATIC_PAGES = [
  { path: '/', alt: { ja: '/', en: '/en' }, title: '裕輝ラボ（ゆうきラボ）トップ', image: '/img/og.jpg' },
  { path: '/en', alt: { ja: '/', en: '/en' }, title: 'Yuki Lab home (English)' },
  { path: '/company', title: '会社概要｜裕輝ラボ・株式会社裕輝' },
  { path: '/record', title: '裕輝レコード（Yuki Record）', image: '/img/og-record.jpg' },
];

export { UPDATED, SITE };
