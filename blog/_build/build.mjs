#!/usr/bin/env node
// Video-to-article factory for www.videoproduction.plus/blog.
//
// Each file in blog/_src/<slug>.md is one article: a JSON front matter block
// (video id, title, description, FAQ, related links) up to the first "---"
// line, then the body in a small Markdown dialect. Run `node blog/_build/build.mjs`
// to render blog/<slug>/index.html for every article, blog/index.html (the hub)
// and the blog entries in sitemap.xml. The output is committed: the site is
// static and Vercel serves it as-is, so there is no build step on deploy.
//
// Body tokens:  {{video}}      the YouTube embed (lazy: thumbnail, iframe on click)
//               {{takeaways}}  the "Key takeaways" card from front matter
//               {{cta}}        the mid-article VP+ funnel band
//               {{jobs}}       the live-jobs band (links to hiring.videoproduction.plus/jobs)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const SRC = path.join(ROOT, "blog/_src");
const SITE = "https://www.videoproduction.plus";
const HIRING = "https://hiring.videoproduction.plus";
const CHECKOUT = "https://checkout.videoproduction.plus/premium-intro";
const ORG_ID = `${SITE}/#organization`;
const AUTHOR = {
  "@type": "Person",
  "@id": `${SITE}/#jack-cole`,
  name: "Jack Cole",
  url: "https://www.youtube.com/@ItsJackCole",
  jobTitle: "Founder, Video Production+",
  image: `${SITE}/media/newlook/jack-avatar.webp`,
  sameAs: ["https://www.youtube.com/@ItsJackCole", "https://x.com/JackCole", "https://www.instagram.com/itsjackcole/"],
  worksFor: { "@id": ORG_ID },
};
const ENTITY_SENTENCE =
  "Video Production+ (VP+) is the gated freelance video editing marketplace founded by Jack Cole: clients post paid jobs every day, vetted editors apply, and members get the Claude Code AI editing skills library and weekly live sessions.";

// ---------- tiny markdown ----------
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function inline(s) {
  return esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*]+?)\*/g, "$1<em>$2</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, t, u) => {
      const ext = /^https?:\/\//.test(u) && !u.startsWith(SITE);
      return `<a href="${u}"${ext ? ' target="_blank" rel="noopener"' : ""}>${t}</a>`;
    });
}
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
function markdown(body, tokens) {
  const lines = body.split("\n");
  const out = [];
  let i = 0;
  const flushPara = (buf) => { if (buf.length) out.push(`<p>${inline(buf.join(" "))}</p>`); buf.length = 0; };
  const buf = [];
  while (i < lines.length) {
    const l = lines[i];
    const t = l.trim();
    if (!t) { flushPara(buf); i++; continue; }
    const tok = t.match(/^\{\{(\w+)\}\}$/);
    if (tok) { flushPara(buf); out.push(tokens[tok[1]] || ""); i++; continue; }
    if (t === "---") { flushPara(buf); out.push("<hr />"); i++; continue; }
    const h = t.match(/^(#{2,3})\s+(.+)$/);
    if (h) { flushPara(buf); const lvl = h[1].length; out.push(`<h${lvl} id="${slugify(h[2])}">${inline(h[2])}</h${lvl}>`); i++; continue; }
    if (t.startsWith("> ")) {
      flushPara(buf); const q = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) { q.push(lines[i].trim().slice(2)); i++; }
      out.push(`<blockquote><p>${inline(q.join(" "))}</p></blockquote>`); continue;
    }
    if (/^[-*]\s+/.test(t) || /^\d+\.\s+/.test(t)) {
      flushPara(buf); const ordered = /^\d+\./.test(t); const items = [];
      while (i < lines.length && (/^[-*]\s+/.test(lines[i].trim()) || /^\d+\.\s+/.test(lines[i].trim()))) {
        items.push(lines[i].trim().replace(/^([-*]|\d+\.)\s+/, "")); i++;
      }
      out.push(`<${ordered ? "ol" : "ul"}>${items.map((x) => `<li>${inline(x)}</li>`).join("")}</${ordered ? "ol" : "ul"}>`); continue;
    }
    buf.push(t); i++;
  }
  flushPara(buf);
  return out.join("\n");
}
const words = (s) => s.replace(/\{\{\w+\}\}/g, "").split(/\s+/).filter(Boolean).length;
const isoDuration = (d) => d; // already "PT11M14S" in source

// ---------- shared chrome ----------
const ICON_ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 5 7 7-7 7"/></svg>';
function head({ title, description, canonical, image, imageAlt, type = "article", jsonld, extra = "" }) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta name="theme-color" content="#080810" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <meta name="author" content="Jack Cole" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:site_name" content="Video Production+" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:type" content="${type}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:alt" content="${esc(imageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@VidProPlus" />
    <meta name="twitter:creator" content="@JackCole" />
    <meta name="twitter:image" content="${image}" />
    ${extra}
    <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48" />
    <link rel="icon" type="image/png" sizes="192x192" href="/media/brand/icon-192.png" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="preconnect" href="https://fonts.cdnfonts.com" crossorigin />
    <link href="https://fonts.cdnfonts.com/css/lufga" rel="stylesheet" />
    <link rel="stylesheet" href="/styles.css" />
    <link rel="stylesheet" href="/blog/blog.css" />
    <script type="application/ld+json">${JSON.stringify(jsonld)}</script>
  </head>`;
}
function nav() {
  return `    <header class="nav" id="top">
      <div class="container nav__inner">
        <a class="nav__brand" href="/" aria-label="Video Production Plus home">
          <img src="/media/VPP%20logo.png" alt="Video Production+" class="nav__logo" />
        </a>
        <nav class="nav__pill" id="navPill" aria-label="Primary">
          <a href="/blog">Blog</a>
          <a href="${HIRING}/jobs">Find Jobs</a>
          <a href="/#ai-skills">AI Skills</a>
          <a href="/#pricing">Pricing</a>
          <a class="btn btn--primary btn--glow nav__pill-cta" href="${CHECKOUT}">Join VP+</a>
        </nav>
        <div class="nav__right">
          <a class="btn btn--primary btn--glow nav__cta" href="${CHECKOUT}">Join VP+ &middot; $24</a>
        </div>
        <button class="nav__menu" id="navMenu" aria-label="Toggle menu" aria-expanded="false" aria-controls="navPill">
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>`;
}
function footer() {
  return `    <footer class="footer">
      <div class="container footer__inner footer__inner--slim">
        <div class="footer__brand">
          <a class="footer__logo" href="/" aria-label="Video Production+ home"><img src="/media/VPP%20logo.png" alt="Video Production+" /></a>
          <p class="footer__tagline">The gated marketplace where high-paying clients come looking for elite video editors.</p>
          <div class="footer__socials">
            <a class="footer__social" href="https://www.youtube.com/@ItsJackCole" aria-label="YouTube" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg></a>
            <a class="footer__social" href="https://x.com/VidProPlus" aria-label="X (Twitter)" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
            <a class="footer__social" href="https://www.instagram.com/vidproplus/" aria-label="Instagram" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg></a>
          </div>
        </div>
        <div class="footer__col">
          <h4 class="footer__heading">Explore</h4>
          <ul class="footer__nav">
            <li><a href="/blog">Blog</a></li>
            <li><a href="${HIRING}/jobs">Video editing jobs</a></li>
            <li><a href="${HIRING}/hire">Hire a video editor</a></li>
            <li><a href="/#ai-skills">AI Skills</a></li>
            <li><a href="/#pricing">Pricing</a></li>
          </ul>
        </div>
        <div class="footer__cta">
          <span class="footer__cta-eyebrow"><span class="footer__cta-dot" aria-hidden="true"></span>New jobs every single day</span>
          <h3 class="footer__cta-title">Get on the marketplace.</h3>
          <a class="btn btn--primary btn--glow footer__cta-btn" href="${CHECKOUT}">Join VP+ ${ICON_ARROW}</a>
        </div>
      </div>
      <div class="footer__bottom">
        <div class="container footer__bottom-inner">
          <span>&copy; <span id="year"></span> Video Production+. All rights reserved.</span>
          <nav class="footer__legal-links" aria-label="Legal"><a href="/terms">Terms</a><a href="/privacy">Privacy</a></nav>
        </div>
      </div>
    </footer>
    <script src="/script.js" defer></script>`;
}
const videoEmbed = (a) => `<figure class="post__video" data-video="${a.videoId}">
  <button class="post__play" type="button" aria-label="Play: ${esc(a.videoTitle)}">
    <img src="https://i.ytimg.com/vi/${a.videoId}/maxresdefault.jpg" alt="${esc(a.videoTitle)}" width="1280" height="720" loading="eager" decoding="async" fetchpriority="high" />
    <span class="post__play-btn" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
    <span class="post__play-meta"><span>Watch on YouTube</span><span>${esc(a.durationLabel)}</span></span>
  </button>
  <figcaption>${esc(a.videoTitle)} &middot; Jack Cole on YouTube</figcaption>
</figure>`;
const takeaways = (a) => `<aside class="post__takeaways" aria-labelledby="takeaways">
  <h2 id="takeaways">Key takeaways</h2>
  <ul>${a.takeaways.map((t) => `<li>${inline(t)}</li>`).join("")}</ul>
</aside>`;
const ctaBand = (a) => `<aside class="post__cta">
  <span class="kicker">Inside VP+</span>
  <h3>${esc(a.cta?.title || "Learn the skill. Then get paid for it.")}</h3>
  <p>${inline(a.cta?.body || "VP+ members get the Claude Code skill files from these videos, weekly live sessions, and a private marketplace where clients post new paid editing jobs every day.")}</p>
  <div class="post__cta-row">
    <a class="btn btn--primary btn--lg btn--glow" href="${CHECKOUT}">Join VP+ &middot; $24 first month ${ICON_ARROW}</a>
    <a class="btn btn--ghost btn--lg" href="/#ai-skills">See the AI skills</a>
  </div>
</aside>`;
const jobsBand = (a) => {
  const links = (a.jobLinks || []).map((j) => `<a class="chip" href="${HIRING}${j.path}">${esc(j.label)}</a>`).join("");
  return `<aside class="post__jobs">
  <div>
    <span class="kicker">Live on the marketplace</span>
    <h3>Open video editing jobs right now</h3>
    <p>Real briefs with real budgets, posted by clients on Video Production+. Public to read, join to apply.</p>
  </div>
  <div class="post__jobs-links">${links}<a class="chip chip--primary" href="${HIRING}/jobs">All open jobs ${ICON_ARROW}</a></div>
</aside>`;
};
const faqBlock = (a) => `<section class="post__faq" aria-labelledby="faq-title">
  <h2 id="faq-title">Questions people ask</h2>
  <div class="faq__accordion">${a.faq.map((f) => `
    <details class="faq__item">
      <summary><span class="faq__q-text">${esc(f.q)}</span><span class="faq__toggle" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></span></summary>
      <div class="faq__answer"><p>${inline(f.a)}</p></div>
    </details>`).join("")}
  </div>
</section>`;
const dateLabel = (iso) => new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

// ---------- load ----------
const files = fs.readdirSync(SRC).filter((f) => f.endsWith(".md") && f !== "README.md").sort();
const articles = files.map((f) => {
  const raw = fs.readFileSync(path.join(SRC, f), "utf8");
  const cut = raw.indexOf("\n---\n");
  const meta = JSON.parse(raw.slice(0, cut));
  const body = raw.slice(cut + 5).trim();
  return { ...meta, slug: meta.slug || f.replace(/\.md$/, ""), body };
}).sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
const MODIFIED = new Date().toISOString().slice(0, 10);

// ---------- article pages ----------
for (const a of articles) {
  const url = `${SITE}/blog/${a.slug}`;
  const thumb = `https://i.ytimg.com/vi/${a.videoId}/maxresdefault.jpg`;
  const related = articles.filter((r) => r.slug !== a.slug).slice(0, 3);
  const html = markdown(a.body, { video: videoEmbed(a), takeaways: takeaways(a), cta: ctaBand(a), jobs: jobsBand(a) });
  const jsonld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: a.title,
        description: a.description,
        image: [thumb],
        datePublished: a.publishedAt,
        dateModified: `${MODIFIED}T00:00:00Z`,
        author: AUTHOR,
        publisher: { "@id": ORG_ID },
        mainEntityOfPage: url,
        wordCount: words(a.body),
        keywords: (a.keywords || []).join(", "),
        video: { "@id": `${url}#video` },
        isPartOf: { "@id": `${SITE}/blog#blog` },
      },
      {
        "@type": "VideoObject",
        "@id": `${url}#video`,
        name: a.videoTitle,
        description: a.videoDescription || a.description,
        thumbnailUrl: [thumb],
        uploadDate: a.publishedAt,
        duration: isoDuration(a.duration),
        embedUrl: `https://www.youtube-nocookie.com/embed/${a.videoId}`,
        contentUrl: `https://www.youtube.com/watch?v=${a.videoId}`,
        author: AUTHOR,
        publisher: { "@id": ORG_ID },
      },
      { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: a.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Video Production+", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
          { "@type": "ListItem", position: 3, name: a.title, item: url },
        ],
      },
    ],
  };
  const page = `${head({ title: `${a.title} | Video Production+`, description: a.description, canonical: url, image: thumb, imageAlt: a.videoTitle, jsonld, extra: `<meta property="article:published_time" content="${a.publishedAt}" /><meta property="article:author" content="Jack Cole" />` })}
  <body class="clients-page blog-page">
${nav()}
    <main class="post">
      <div class="post__atmosphere" aria-hidden="true"><div class="hero__glow hero__glow--1"></div><div class="hero__grid"></div></div>
      <div class="container post__wrap">
        <nav class="post__crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/blog">Blog</a><span>/</span><span aria-current="page">${esc(a.shortTitle || a.title)}</span></nav>
        <header class="post__head">
          <span class="kicker">${esc(a.kicker || "From the channel")}</span>
          <h1>${inline(a.title)}</h1>
          <p class="post__lede">${inline(a.lede)}</p>
          <div class="post__byline">
            <img src="/media/newlook/jack-avatar.webp" alt="Jack Cole" width="40" height="40" loading="lazy" />
            <div><strong>Jack Cole</strong><span>Founder, Video Production+ &middot; ${dateLabel(a.publishedAt)} &middot; ${Math.max(4, Math.round(words(a.body) / 220))} min read</span></div>
          </div>
        </header>
        <article class="post__body">
${html}
${faqBlock(a)}
          <p class="post__entity">${esc(ENTITY_SENTENCE)} <a href="/#pricing">Membership is $24 for the first month.</a></p>
        </article>
        <section class="post__related" aria-labelledby="related-title">
          <h2 id="related-title">Keep reading</h2>
          <div class="post__related-grid">${related.map((r) => `
            <a class="post-card" href="/blog/${r.slug}">
              <img src="https://i.ytimg.com/vi/${r.videoId}/mqdefault.jpg" alt="" width="320" height="180" loading="lazy" decoding="async" />
              <span class="post-card__body"><strong>${esc(r.shortTitle || r.title)}</strong><span>${dateLabel(r.publishedAt)}</span></span>
            </a>`).join("")}
          </div>
        </section>
      </div>
    </main>
${footer()}
    <script>
      // Lazy YouTube: swap the poster for the player on click (no iframe until then).
      document.querySelectorAll('.post__video').forEach(function (fig) {
        var id = fig.getAttribute('data-video');
        fig.querySelector('.post__play').addEventListener('click', function () {
          var f = document.createElement('iframe');
          f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
          f.title = 'YouTube video'; f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'; f.allowFullscreen = true;
          fig.classList.add('is-playing'); this.replaceWith(f);
        });
      });
    </script>
  </body>
</html>
`;
  fs.mkdirSync(path.join(ROOT, "blog", a.slug), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "blog", a.slug, "index.html"), page);
  console.log(`built /blog/${a.slug} (${words(a.body)} words)`);
}

// ---------- hub ----------
{
  const url = `${SITE}/blog`;
  const jsonld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Blog", "@id": `${url}#blog`, name: "The Video Engineer: the Video Production+ blog", url, description: "Guides for freelance video editors on landing paying clients, charging more and editing with AI, from Jack Cole, founder of Video Production+ (VP+).", publisher: { "@id": ORG_ID }, author: AUTHOR,
        blogPost: articles.map((a) => ({ "@type": "BlogPosting", "@id": `${SITE}/blog/${a.slug}#article`, headline: a.title, url: `${SITE}/blog/${a.slug}`, datePublished: a.publishedAt, image: `https://i.ytimg.com/vi/${a.videoId}/maxresdefault.jpg` })) },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Video Production+", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: "Blog", item: url }] },
    ],
  };
  const [lead, ...rest] = articles;
  const card = (a, big) => `<a class="post-card${big ? " post-card--lead" : ""}" href="/blog/${a.slug}">
            <img src="https://i.ytimg.com/vi/${a.videoId}/${big ? "maxresdefault" : "hqdefault"}.jpg" alt="${esc(a.videoTitle)}" width="${big ? 1280 : 480}" height="${big ? 720 : 360}" loading="${big ? "eager" : "lazy"}" decoding="async" />
            <span class="post-card__body"><span class="post-card__kicker">${esc(a.kicker || "Article")}</span><strong>${esc(a.title)}</strong><span class="post-card__desc">${esc(a.description)}</span><span class="post-card__meta">${dateLabel(a.publishedAt)} &middot; ${Math.max(4, Math.round(words(a.body) / 220))} min read &middot; ${esc(a.durationLabel)} video</span></span>
          </a>`;
  const page = `${head({ title: "Blog: AI video editing, Claude Code workflows and the editing market | Video Production+", description: "Guides for video editors who want to land paying clients, charge more and edit with AI. Step-by-step, from Jack Cole, founder of Video Production+ (VP+).", canonical: url, image: `https://i.ytimg.com/vi/${lead.videoId}/maxresdefault.jpg`, imageAlt: lead.videoTitle, type: "website", jsonld })}
  <body class="clients-page blog-page">
${nav()}
    <main class="post hub">
      <div class="post__atmosphere" aria-hidden="true"><div class="hero__glow hero__glow--1"></div><div class="hero__grid"></div></div>
      <div class="container">
        <header class="hub__head">
          <span class="kicker">The Video Engineer</span>
          <h1>Land clients. Charge more. <span class="grad">Edit with AI.</span></h1>
          <p class="post__lede">Guides for video editors who want to get paid more, not replaced. Jack Cole runs Video Production+ (VP+), where 600+ editors land paying clients. Each guide below walks through one of his videos step by step: the AI workflows he uses, what clients are paying for right now, and how to become the editor they hire again.</p>
        </header>
        <div class="hub__grid">
          ${card(lead, true)}
          ${rest.map((a) => card(a, false)).join("\n          ")}
        </div>
        ${jobsBand({ jobLinks: [{ path: "/jobs/short-form-video-editing-jobs", label: "Short form" }, { path: "/jobs/long-form-video-editing-jobs", label: "Long form" }, { path: "/jobs/gaming-video-editing-jobs", label: "Gaming" }, { path: "/jobs/retainer-video-editing-jobs", label: "Retainers" }] })}
        <p class="post__entity">${esc(ENTITY_SENTENCE)}</p>
      </div>
    </main>
${footer()}
  </body>
</html>
`;
  fs.writeFileSync(path.join(ROOT, "blog/index.html"), page);
  console.log("built /blog");
}

// ---------- sitemap ----------
{
  const p = path.join(ROOT, "sitemap.xml");
  let xml = fs.readFileSync(p, "utf8");
  const START = "  <!-- blog:start (generated by blog/_build/build.mjs) -->";
  const END = "  <!-- blog:end -->";
  const entries = [`  <url>\n    <loc>${SITE}/blog</loc>\n    <lastmod>${MODIFIED}</lastmod>\n  </url>`]
    .concat(articles.map((a) => `  <url>\n    <loc>${SITE}/blog/${a.slug}</loc>\n    <lastmod>${MODIFIED}</lastmod>\n  </url>`))
    .join("\n");
  const block = `${START}\n${entries}\n${END}`;
  if (xml.includes(START)) xml = xml.replace(new RegExp(`${START.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[\\s\\S]*?${END.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`), block);
  else xml = xml.replace("</urlset>", `${block}\n</urlset>`);
  fs.writeFileSync(p, xml);
  console.log("sitemap updated");
}
