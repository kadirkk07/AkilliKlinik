import test from "node:test";
import assert from "node:assert/strict";
import { pages,siteRoot } from "../src/routes.js";
import { copy } from "../src/content.js";
import { shared } from "../src/ui.js";
import { screen } from "../src/screens.js";

const root = siteRoot("https://example.org/AkilliKlinik/");
const entries = pages(root);

test("Ana sayfadaki iki adım ve hekim bağlantısı seçilen dilde kalır", () => {
  for (const page of entries.filter(p => p.key === "home")) {
    const t = copy[page.lang];
    const props = { ...page,root,t };
    const html = screen(props,shared(props));
    const doctors = entries.find(p => p.key === "doctors" && p.lang === page.lang);
    assert.equal(t.lead.length,2);
    assert.ok(html.includes(`<p>${t.lead[0]} <span>${t.lead[1]}</span></p>`));
    assert.equal(html.match(/class="text-link doctor-link"/g)?.length,1);
    assert.ok(html.includes(`class="text-link doctor-link" href="${doctors.url.pathname}">${t.browse}`));
  }
});

test("Beş sayfanın iki dilde başlıkları, açıklamaları ve içerikleri eksiksiz", () => {
  const titles = new Set();
  const descriptions = new Set();
  assert.equal(entries.length,10);
  for (const page of entries) {
    const t = copy[page.lang];
    const [title,description] = t.meta[page.key];
    titles.add(title);
    descriptions.add(description);
    const props = { ...page,root,t };
    const ui = shared(props);
    const body = screen(props,ui);
    assert.equal(body.match(/<h1[ >]/g)?.length,1);
    assert.doesNotMatch(body,/lorem ipsum|undefined|\[object Object\]/i);
    assert.equal((ui.header.match(/aria-current="page"/g)||[]).length,page.indexable ? 1 : 0);
  }
  assert.equal(titles.size,entries.length);
  assert.equal(descriptions.size,entries.length);
});

test("Tüm iç bağlantılar ve bölüm çapaları hedefte var", () => {
  const contents = new Map(entries.map(page => {
    const props = { ...page,root,t:copy[page.lang] };
    const ui = shared(props);
    return [page.url.pathname,ui.header+'<main id="main">'+screen(props,ui)+'</main>'+ui.footer+ui.dialog];
  }));
  for (const [path,html] of contents) {
    const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(ids.length,new Set(ids).size);
    for (const [,href] of html.matchAll(/ href="([^"]+)"/g)) {
      const target = new URL(href,new URL(path,root));
      assert.ok(contents.has(target.pathname),href);
      if (target.hash) assert.ok(contents.get(target.pathname).includes('id="' + target.hash.slice(1) + '"'),href);
    }
  }
});
