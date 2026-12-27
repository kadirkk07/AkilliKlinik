// Bir sayfanın iki dildeki adresini aynı anahtar altında tutuyoruz.
// İç sayfalar da tasarımdaki adlarıyla bu tabloya eklenir.
export const routes = {
  home: { tr: "", en: "en/" },
  departments: { tr: 'bolumler/', en: 'en/departments/' },
  doctors: { tr: 'hekimler/', en: 'en/doctors/' },
  contact: { tr: "iletisim/", en: "en/contact/" },
  missing: { tr: "404.html", en: "en/404.html" }
};

export const languages = ["tr", "en"];

export function siteRoot(address) {
  const url = new URL(address);
  if (!["https:", "http:"].includes(url.protocol) || url.search || url.hash ||
      url.username || url.password) {
    throw new Error("Geçerli bir site adresi girin.");
  }
  if (!url.pathname.endsWith("/")) url.pathname += "/";
  return url;
}

export function pageUrl(root, key, lang) {
  if (!Object.hasOwn(routes, key) || !languages.includes(lang)) {
    throw new Error("Sayfa veya dil tanımlı değil.");
  }
  return new URL(routes[key][lang], siteRoot(root));
}

export function languageLink(root, key, currentLanguage) {
  if (!languages.includes(currentLanguage)) throw new Error("Dil tanımlı değil.");
  const lang = currentLanguage === "tr" ? "en" : "tr";
  return { lang, href: pageUrl(root, key, lang).pathname };
}

export function pages(root) {
  return Object.keys(routes).flatMap(key => languages.map(lang => {
    const url = pageUrl(root, key, lang);
    const path = routes[key][lang];
    return {
      key, lang, url,
      file: path === "" || path.endsWith("/") ? path + "index.html" : path,
      indexable: key !== "missing"
    };
  }));
}
