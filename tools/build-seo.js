#!/usr/bin/env node
/* =====================================================================
   SEO BUILD — makes the site easy for Google and AI tools to read.
   Run it after editing content.js:   node tools/build-seo.js
   (If the site is published with the included GitHub Action, it runs
   automatically every time you commit a change.)

   It updates, from content.js and the About/Contact pages:
   - the search/preview tags at the top of every page (title, description,
     link-preview image, structured data about you and every video)
   - a plain-HTML copy of each page's video list, for crawlers that
     don't run JavaScript (the live page draws the same grid as before)
   - sitemap.xml, robots.txt and llms.txt
   - redirect pages so old Fabrik links (/portfolio/...) still work
   ===================================================================== */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const write = (f, s) => {
  fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, f), s);
};

// ---------- Load content.js ----------
const sandbox = { window: {} };
vm.runInNewContext(read("content.js"), sandbox);
const SITE = sandbox.window.SITE;
const PROJECTS = sandbox.window.PROJECTS || [];
const byId = {};
PROJECTS.forEach((p) => (byId[p.id] = p));
const BASE = (SITE.url || "https://onefjef.com").replace(/\/+$/, "");
const abs = (p) => BASE + "/" + p;
const today = new Date().toISOString().slice(0, 10);

// ---------- Helpers ----------
const esc = (s) =>
  String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const xml = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[c]));
const text = (html) =>
  html.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
const clip = (s, n) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…");
const jsonLd = (o) => JSON.stringify(o, null, 1).replace(/</g, "\\u003c");

// Google needs a time zone when a time is given; a plain date is always valid.
function isoDate(d) {
  if (!d) return null;
  if (/T\d\d:\d\d(:\d\d)?$/.test(d)) return d.slice(0, 10);
  return d;
}

function videoIds(url) {
  let m;
  if ((m = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([0-9a-f]+))?/))) return { kind: "vimeo", id: m[1], hash: m[2] };
  if ((m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/))) return { kind: "youtube", id: m[1] };
  return null;
}
function playerUrl(url) {
  const v = videoIds(url);
  if (!v) return url;
  return v.kind === "vimeo"
    ? "https://player.vimeo.com/video/" + v.id + (v.hash ? "?h=" + v.hash : "")
    : "https://www.youtube.com/embed/" + v.id;
}
const isoDuration = (sec) => {
  sec = Math.round(sec);
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  return "PT" + (h ? h + "H" : "") + (m ? m + "M" : "") + s + "S";
};

// ---------- Video info (upload date, length) from Vimeo/YouTube, cached ----------
const CACHE_FILE = "tools/video-info.json";
let cache = {};
try { cache = JSON.parse(read(CACHE_FILE)); } catch (e) {}

async function fetchInfo(p) {
  const v = videoIds(p.video || "");
  if (!v) return null;
  try {
    if (v.kind === "vimeo") {
      const r = await fetch("https://vimeo.com/api/oembed.json?url=" + encodeURIComponent(p.video));
      if (!r.ok) return null;
      const d = await r.json();
      return {
        uploadDate: d.upload_date ? d.upload_date.replace(" ", "T") : null,
        duration: d.duration || null,
        description: (d.description || "").trim()
      };
    }
    const r = await fetch("https://www.youtube.com/watch?v=" + v.id, { headers: { "Accept-Language": "en" } });
    if (!r.ok) return null;
    const h = await r.text();
    const date = (h.match(/itemprop="uploadDate" content="([^"]+)"/) || h.match(/"uploadDate":"([^"]+)"/) || [])[1];
    const len = (h.match(/"lengthSeconds":"(\d+)"/) || [])[1];
    return { uploadDate: date || null, duration: len ? +len : null, description: "" };
  } catch (e) {
    return null;
  }
}

// ---------- Pages ----------
const sections = SITE.sections || [];
const home = sections.find((s) => s.id === "home");
const menuSections = sections.filter((s) => s.id !== "home");
const TITLE_SUFFIX = SITE.name + " :: filmmaker / editor / podcaster";
const DEFAULT_DESC = "The portfolio of award-winning filmmaker, editor, and podcaster " + SITE.name + ".";
const DEFAULT_IMAGE = "media/thumbs/after-you-left.jpg";

// The page each video "belongs" to (its first menu page) — used for the sitemap and video links
const homeOf = {};
menuSections.forEach((s) => s.projects.forEach((id) => { if (!homeOf[id]) homeOf[id] = s.id; }));

// About text, straight from about/index.html
const aboutHtml = read("about/index.html");
const aboutParas = [...aboutHtml.matchAll(/<p(?: class="(?:lead)")?>([\s\S]*?)<\/p>/g)].map((m) => text(m[1])).filter(Boolean);
const aboutFirstSentence = aboutParas[0] ? aboutParas[0].split(/(?<=\.)\s/)[0] : DEFAULT_DESC;
const contactHtml = read("contact/index.html");
const email = (contactHtml.match(/class="contact-email">([^<]+)</) || [])[1] || "";

function sectionDescription(s) {
  const items = s.projects.map((id) => byId[id]).filter(Boolean)
    .map((p) => p.title + (p.client ? " (" + p.client + ")" : ""));
  let d = s.title + " work by award-winning filmmaker, editor, and podcaster " + SITE.name + ": ";
  const parts = [];
  for (const it of items) {
    if ((d + parts.concat(it).join(", ")).length > 155) break;
    parts.push(it);
  }
  return d + parts.join(", ") + (parts.length < items.length ? ", and more." : ".");
}

const pages = [
  { id: "home", path: "", file: "index.html", title: TITLE_SUFFIX, desc: DEFAULT_DESC, section: home, image: DEFAULT_IMAGE, h1: SITE.name + " — filmmaker, editor, podcaster" },
  ...menuSections.map((s) => {
    const first = byId[s.projects[0]];
    return {
      id: s.id, path: s.id + "/", file: s.id + "/index.html", section: s,
      title: s.title + " - " + TITLE_SUFFIX, desc: sectionDescription(s),
      image: first && first.thumb ? "media/thumbs/" + first.thumb : DEFAULT_IMAGE,
      h1: s.title + " – " + SITE.name
    };
  }),
  { id: "about", path: "about/", file: "about/index.html", title: "About - " + TITLE_SUFFIX, desc: aboutFirstSentence, image: DEFAULT_IMAGE, h1: "About " + SITE.name },
  { id: "contact", path: "contact/", file: "contact/index.html", title: "Contact - " + TITLE_SUFFIX,
    desc: "Contact " + SITE.name + ", award-winning filmmaker, editor, and podcaster" + (email ? ": " + email : "."), image: DEFAULT_IMAGE, h1: "Contact " + SITE.name }
];

// ---------- Structured data ----------
const sameAs = (SITE.social || []).map((s) => s.url).filter((u) => /^https?:/.test(u));
const person = {
  "@type": "Person",
  "@id": BASE + "/#person",
  name: SITE.name,
  url: BASE + "/",
  jobTitle: "Editor, producer, and filmmaker",
  description: SITE.tagline,
  award: /Webby People’s Voice Award|Webby People's Voice Award/.test(aboutHtml) ? ["2025 Webby People’s Voice Award"] : undefined,
  knowsAbout: ["Video editing", "Podcast production", "Filmmaking", "Branded content", "Political media"],
  email: email ? "mailto:" + email : undefined,
  sameAs
};
const website = { "@type": "WebSite", "@id": BASE + "/#website", name: SITE.name, url: BASE + "/", inLanguage: "en", publisher: { "@id": BASE + "/#person" } };

function videoObject(p, pageId) {
  const info = cache[p.id] || {};
  const owner = homeOf[p.id] || pageId;
  const desc = p.description || info.description || (p.title + (p.client ? " — " + p.client : ""));
  return {
    "@type": "VideoObject",
    "@id": abs(owner + "/") + "#" + p.id,
    name: p.title,
    description: clip(desc, 500),
    thumbnailUrl: p.thumb ? abs("media/thumbs/" + p.thumb) : undefined,
    uploadDate: isoDate(info.uploadDate) || undefined,
    duration: info.duration ? isoDuration(info.duration) : undefined,
    embedUrl: playerUrl(p.video),
    url: abs(owner + "/") + "#" + p.id,
    contributor: { "@id": BASE + "/#person" },
    sourceOrganization: p.client ? { "@type": "Organization", name: p.client } : undefined
  };
}

function graphFor(pg) {
  const url = abs(pg.path);
  const node = {
    "@type": pg.id === "about" ? "ProfilePage" : pg.id === "contact" ? "ContactPage" : pg.section ? "CollectionPage" : "WebPage",
    "@id": url + "#webpage",
    url, name: pg.title, description: pg.desc, inLanguage: "en",
    isPartOf: { "@id": BASE + "/#website" },
    about: { "@id": BASE + "/#person" },
    primaryImageOfPage: abs(pg.image)
  };
  if (pg.id === "about") node.mainEntity = { "@id": BASE + "/#person" };
  if (pg.section) {
    node.mainEntity = {
      "@type": "ItemList",
      itemListElement: pg.section.projects.map((id) => byId[id]).filter(Boolean)
        .map((p, i) => ({ "@type": "ListItem", position: i + 1, item: videoObject(p, pg.id) }))
    };
  }
  const graph = [person, website, node];
  if (pg.id !== "home") {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE.name, item: BASE + "/" },
        { "@type": "ListItem", position: 2, name: pg.section ? pg.section.title : pg.id === "about" ? "About" : "Contact", item: url }
      ]
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

// ---------- Write each page's <head> tags and crawler copy of the grid ----------
function headBlock(pg) {
  const url = abs(pg.path), img = abs(pg.image);
  return [
    "<!-- SEO START: written by tools/build-seo.js from content.js. Edits here get replaced. -->",
    "  <title>" + esc(pg.title) + "</title>",
    '  <meta name="description" content="' + esc(pg.desc) + '">',
    '  <meta name="author" content="' + esc(SITE.name) + '">',
    '  <meta name="robots" content="index, follow, max-image-preview:large, max-video-preview:-1">',
    '  <link rel="canonical" href="' + esc(url) + '">',
    '  <meta property="og:site_name" content="' + esc(SITE.name) + '">',
    '  <meta property="og:locale" content="en_US">',
    '  <meta property="og:type" content="' + (pg.id === "about" ? "profile" : "website") + '">',
    '  <meta property="og:title" content="' + esc(pg.title) + '">',
    '  <meta property="og:description" content="' + esc(pg.desc) + '">',
    '  <meta property="og:url" content="' + esc(url) + '">',
    '  <meta property="og:image" content="' + esc(img) + '">',
    '  <meta name="twitter:card" content="summary_large_image">',
    '  <meta name="twitter:title" content="' + esc(pg.title) + '">',
    '  <meta name="twitter:description" content="' + esc(pg.desc) + '">',
    '  <meta name="twitter:image" content="' + esc(img) + '">',
    '  <link rel="sitemap" type="application/xml" href="' + esc(abs("sitemap.xml")) + '">',
    '  <script type="application/ld+json">\n' + jsonLd(graphFor(pg)) + "\n  </script>",
    "  <!-- SEO END -->"
  ].join("\n");
}

function staticGrid(pg) {
  const rootRel = pg.path ? "../" : "";
  return pg.section.projects.map((id) => byId[id]).filter(Boolean).map((p) =>
    '<a class="tile" href="#' + esc(p.id) + '" data-id="' + esc(p.id) + '">' +
      '<div class="frame">' + (p.thumb ? '<img loading="lazy" src="' + rootRel + "media/thumbs/" + esc(p.thumb) + '" alt="' + esc(p.title) + '">' : "") +
      '<span class="play" aria-hidden="true"></span></div>' +
      '<div class="caption"><strong>' + esc(p.title) + "</strong>" + (p.client ? '<span class="client">' + esc(p.client) + "</span>" : "") +
      "</div></a>").join("\n      ");
}

function staticNav(pg) {
  const rootRel = pg.path ? "../" : "";
  const links = [{ href: rootRel || "./", t: "Home" }, { href: rootRel + "about/", t: "About" }]
    .concat(menuSections.map((s) => ({ href: rootRel + s.id + "/", t: s.title })))
    .concat([{ href: rootRel + "contact/", t: "Contact" }]);
  return "<noscript><nav><ul>" + links.map((l) => '<li><a href="' + esc(l.href) + '">' + esc(l.t) + "</a></li>").join("") + "</ul></nav></noscript>";
}

function updatePage(pg) {
  let html = read(pg.file);
  // Remove old tags this script now writes
  html = html.replace(/\s*<!-- SEO START[\s\S]*?<!-- SEO END -->/, "");
  html = html.replace(/^\s*<(title>.*<\/title|meta name="description"[^>]*|meta property="og:[^>]*|meta name="twitter:[^>]*|link rel="canonical"[^>]*)>\s*\n/gm, "");
  html = html.replace(/(<meta name="viewport"[^>]*>\n)/, "$1  " + headBlock(pg) + "\n");
  html = html.replace(/<h1 class="visually-hidden">[^<]*<\/h1>/, '<h1 class="visually-hidden">' + esc(pg.h1) + "</h1>");
  html = html.replace(/\s*<noscript><nav>[\s\S]*?<\/nav><\/noscript>/, "");
  html = html.replace(/(<h1 class="visually-hidden">[^<]*<\/h1>)/, "$1\n    " + staticNav(pg));
  if (pg.section) {
    html = html.replace(/<div id="grid">[\s\S]*?<\/div>\s*<\/main>/,
      '<div id="grid">\n      <!-- Plain copy of the video list for search engines; the live page redraws it from content.js -->\n      ' +
      staticGrid(pg) + "\n    </div>\n  </main>");
  }
  write(pg.file, html);
}

// ---------- sitemap.xml, robots.txt, llms.txt ----------
function sitemap() {
  const urls = pages.map((pg) => {
    const vids = pg.section && pg.id !== "home"
      ? pg.section.projects.filter((id) => homeOf[id] === pg.id).map((id) => byId[id]).filter((p) => p && p.thumb && p.video)
      : [];
    return "  <url>\n    <loc>" + xml(abs(pg.path)) + "</loc>\n    <lastmod>" + today + "</lastmod>\n" +
      vids.map((p) => {
        const info = cache[p.id] || {};
        const desc = p.description || info.description || (p.title + (p.client ? " — " + p.client : ""));
        return "    <video:video>\n" +
          "      <video:thumbnail_loc>" + xml(abs("media/thumbs/" + p.thumb)) + "</video:thumbnail_loc>\n" +
          "      <video:title>" + xml(p.title) + "</video:title>\n" +
          "      <video:description>" + xml(clip(desc, 2000)) + "</video:description>\n" +
          "      <video:player_loc>" + xml(playerUrl(p.video)) + "</video:player_loc>\n" +
          (info.duration ? "      <video:duration>" + Math.round(info.duration) + "</video:duration>\n" : "") +
          (info.uploadDate ? "      <video:publication_date>" + xml(isoDate(info.uploadDate)) + "</video:publication_date>\n" : "") +
          "    </video:video>\n";
      }).join("") +
      "  </url>";
  });
  return '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n' +
    urls.join("\n") + "\n</urlset>\n";
}

function robots() {
  return [
    "# Everyone is welcome to read this site, including search engines and AI assistants.",
    "User-agent: *",
    "Allow: /",
    "",
    "User-agent: GPTBot",
    "User-agent: OAI-SearchBot",
    "User-agent: ChatGPT-User",
    "User-agent: ClaudeBot",
    "User-agent: Claude-SearchBot",
    "User-agent: Claude-User",
    "User-agent: PerplexityBot",
    "User-agent: Google-Extended",
    "User-agent: Applebot-Extended",
    "Allow: /",
    "",
    "Sitemap: " + abs("sitemap.xml"),
    ""
  ].join("\n");
}

function llms() {
  const out = ["# " + SITE.name, "", "> " + SITE.tagline, ""];
  out.push(...aboutParas.filter((t) => !/^Let.s work together/.test(t)).map((t) => t + "\n"));
  if (email) out.push("Contact: " + email + " (" + abs("contact/") + ")", "");
  out.push("## Pages", "");
  out.push("- [About](" + abs("about/") + ")");
  menuSections.forEach((s) => out.push("- [" + s.title + "](" + abs(s.id + "/") + ")"));
  out.push("- [Contact](" + abs("contact/") + ")", "");
  menuSections.forEach((s) => {
    out.push("## " + s.title, "");
    s.projects.map((id) => byId[id]).filter(Boolean).forEach((p) => {
      const info = cache[p.id] || {};
      const bits = [p.client, p.description && p.description !== p.title ? p.description : "", info.uploadDate ? info.uploadDate.slice(0, 4) : ""].filter(Boolean);
      out.push("- [" + p.title + "](" + abs(s.id + "/") + "#" + p.id + ")" + (bits.length ? ": " + bits.join(". ") : "") + " Video: " + p.video);
    });
    out.push("");
  });
  out.push("## Elsewhere", "");
  (SITE.social || []).filter((s) => /^https?:/.test(s.url)).forEach((s) => out.push("- [" + s.label + "](" + s.url + ")"));
  out.push("");
  return out.join("\n");
}

// ---------- Redirects for old Fabrik links ----------
function redirects() {
  let map = {};
  try { map = JSON.parse(read("tools/old-links.json")); } catch (e) { return 0; }
  Object.entries(map).forEach(([from, to]) => {
    const depth = from.split("/").length;
    const rel = "../".repeat(depth) + to;
    const [pagePath, hash] = to.split("#");
    const p = hash ? byId[hash] : null;
    const name = p ? p.title + " - " + SITE.name : SITE.name;
    write(from + "/index.html",
      '<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8">\n' +
      "<title>" + esc(name) + "</title>\n" +
      '<link rel="canonical" href="' + esc(abs(pagePath)) + '">\n' +
      '<meta name="robots" content="noindex, follow">\n' +
      '<meta http-equiv="refresh" content="0; url=' + esc(rel) + '">\n' +
      "<script>location.replace(" + JSON.stringify(rel) + ")</script>\n" +
      '</head><body><a href="' + esc(rel) + '">' + esc(name) + "</a></body></html>\n");
  });
  return Object.keys(map).length;
}

// ---------- Run ----------
(async () => {
  const missing = PROJECTS.filter((p) => p.video && !cache[p.id]);
  for (const p of missing) {
    const info = await fetchInfo(p);
    if (info) cache[p.id] = info;
  }
  // Drop cache entries for deleted projects
  Object.keys(cache).forEach((id) => { if (!byId[id]) delete cache[id]; });
  const sorted = {};
  Object.keys(cache).sort().forEach((k) => (sorted[k] = cache[k]));
  write(CACHE_FILE, JSON.stringify(sorted, null, 1) + "\n");

  pages.forEach(updatePage);
  write("sitemap.xml", sitemap());
  write("robots.txt", robots());
  write("llms.txt", llms());
  const n = redirects();

  const noInfo = PROJECTS.filter((p) => p.video && !cache[p.id]).map((p) => p.id);
  console.log("Updated " + pages.length + " pages, sitemap.xml, robots.txt, llms.txt and " + n + " old-link redirects.");
  if (noInfo.length) console.log("Couldn't get upload dates for: " + noInfo.join(", ") + " (private or removed videos; everything else still works).");
})();
