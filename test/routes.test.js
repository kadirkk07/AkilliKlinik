import test from "node:test";
import assert from "node:assert/strict";
import { languages, languageLink, pageUrl, pages, routes } from "../src/routes.js";

test("Dil değişimi hem kök dizinde hem proje alt dizininde aynı sayfayı korur", () => {
  for (const base of ["https://example.org/", "https://example.org/AkilliKlinik"]) {
    for (const key of Object.keys(routes)) {
      for (const lang of languages) {
        const other = languageLink(base, key, lang);
        assert.notEqual(other.lang, lang);
        assert.equal(other.href, pageUrl(base, key, other.lang).pathname);
        const back = languageLink(base, key, other.lang);
        assert.equal(back.href, pageUrl(base, key, lang).pathname);
        assert.equal(back.lang, lang);
      }
    }
  }
  assert.deepEqual(languageLink("https://example.org/AkilliKlinik", "contact", "tr"),
    { lang: "en", href: "/AkilliKlinik/en/contact/" });
});

test("Her sayfa ayrı bir dosyaya yazılır ve dosya adları ASCII ile sınırlıdır", () => {
  const entries = pages("https://example.org");
  const files = entries.map(entry => entry.file);
  assert.equal(new Set(files).size, entries.length);
  assert.ok(files.includes("index.html") && files.includes("en/index.html"));
  for (const file of files) assert.match(file, /^[a-z0-9/-]+\.html$/);
});

test("Her dilde bir hata sayfası vardır ve dizine eklenmez", () => {
  const errors = pages("https://example.org").filter(page => !page.indexable);
  assert.deepEqual(errors.map(page => page.file), ["404.html", "en/404.html"]);
});

test("Yanlış sayfa adı, dil ve site adresi hataları gizlenmez", () => {
  const base = "https://example.org/";
  assert.throws(() => pageUrl(base, "unknown", "en"));
  assert.throws(() => pageUrl(base, "home", "de"));
  assert.throws(() => pageUrl("file:///temp", "home", "tr"));
});
