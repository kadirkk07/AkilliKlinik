import { mkdirSync, copyFileSync, writeFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { copy } from "./src/content.js";
import { pages, pageUrl, siteRoot, languages } from "./src/routes.js";
import { shared } from "./src/ui.js";
import { screen } from "./src/screens.js";

const root = siteRoot(process.env.SITE_URL || "https://kadirkk07.github.io/AkilliKlinik/");
const out = process.env.LOCAL_PREVIEW ? "dist" : "docs";
const entries = pages(root);
function save(file, contents) {
  const dest = join(out,file);
  mkdirSync(dirname(dest), { recursive:true });
  writeFileSync(dest, contents + "\n");
}
save(".nojekyll", "");
for (const file of readdirSync("public")) copyFileSync(join("public",file),join(out,file));
for (const file of ["validation.js", "contact-client.js"]) copyFileSync("src/" + file,join(out,file));

for (const entry of entries) {
  const { key, lang, url, indexable } = entry;
  const t = copy[lang];
  const [title, description] = t.meta[key];
  const props = { ...entry, t, root };
  const ui = shared(props);
  const data = {
    "@context":"https://schema.org", "@type": key === "contact" ? "ContactPage" : "WebPage",
    name:title, url:url.href, description, inLanguage:lang,
    isPartOf:{ "@type":"WebSite", name:"Nora Klinik", url:root.href, inLanguage:languages }
  };
  save(entry.file, `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  ${indexable ? '' : '<meta name="robots" content="noindex">'}
  <link rel="canonical" href="${url}">
  ${languages.map(code => `<link rel="alternate" hreflang="${code}" href="${pageUrl(root,key,code)}">`).join("\n  ")}
  <link rel="alternate" hreflang="x-default" href="${pageUrl(root,key,'tr')}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${new URL('nora.jpg',root)}">
  <meta property="og:image:alt" content="Nora Klinik">
  <meta property="og:locale" content="${lang === 'tr' ? 'tr_TR' : 'en_GB'}">
  <meta name="theme-color" content="#2357db">
  <link rel="icon" href="${ui.asset('mark.svg')}" type="image/svg+xml">
  <link rel="stylesheet" href="${ui.asset('style.css')}">
  <link rel="stylesheet" href="${ui.asset('pages.css')}">
  <script type="application/ld+json">${JSON.stringify(data)}</script>
  <script src="${ui.asset('app.js')}" defer></script>
  ${key === 'contact' ? `<script type="module" src="${ui.asset('contact-client.js')}"></script>` : ''}
</head>
<body>
  ${ui.header}
  <main id="main" tabindex="-1">${screen(props,ui)}</main>
  ${ui.footer}
  ${ui.dialog}
</body>
</html>`);
}
const indexed = entries.filter(entry=>entry.indexable);
save("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexed.map(entry=>`  <url><loc>${entry.url}</loc></url>`).join("\n")}
</urlset>`);
save("robots.txt", "User-agent: *\nAllow: /\nSitemap: " + new URL("sitemap.xml",root));
save("llms.txt", "# Nora Klinik\n\n> Fictional bilingual clinic website created for an educational project. It does not provide medical advice or accept real bookings.\n" +
  languages.map(lang => "\n## " + (lang === "tr" ? "Türkçe" : "English") + "\n\n" +
    indexed.filter(e=>e.lang===lang).map(({key,url})=>`- [${copy[lang].nav[key]}](${url}): ${copy[lang].meta[key][1]}`).join("\n")).join("\n"));
console.log(entries.length + " sayfa hazır. " + out + " / " + root);
