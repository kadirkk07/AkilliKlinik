import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { copy, clinicians } from "../src/content.js";
import { shared } from "../src/ui.js";
import { pages, siteRoot } from "../src/routes.js";
import { screen } from "../src/screens.js";

const root = siteRoot("https://example.org/AkilliKlinik/");
const css = readFileSync(new URL("../public/style.css", import.meta.url), "utf8");
const palette = new Map([...css.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([,k,v]) => [k,v]));

function luminance(name) {
  let value = palette.get(name);
  const ref = /^var\(--([\w-]+)\)$/.exec(value);
  if (ref) value = palette.get(ref[1]);
  assert.match(value, /^#([a-f0-9]{3}|[a-f0-9]{6})$/i);
  const hex = value.length === 4 ? value.slice(1).replace(/./g,"$&$&") : value.slice(1);
  const [r,g,b] = hex.match(/../g).map(pair => {
    const c = parseInt(pair,16)/255;
    return c <= 0.04045 ? c/12.92 : ((c+0.055)/1.055)**2.4;
  });
  return 0.2126*r + 0.7152*g + 0.0722*b;
}

test("Yazı, form sınırı ve odak renkleri iki açık zeminde de okunur", () => {
  for (const bg of ["paper","pale"]) {
    for (const fg of ["ink","muted","blue","hover","alert","success","control","focus"]) {
      const ratio = (luminance(bg)+0.05)/(luminance(fg)+0.05);
      assert.ok(ratio >= (["control","focus"].includes(fg) ? 3 : 4.5), fg + " / " + bg);
    }
  }
});

test("Her dilde içerik atlama bağlantısı, menü, pencere ve form etiketleri var", () => {
  for (const entry of pages(root)) {
    const props = { ...entry, root, t:copy[entry.lang] };
    const ui = shared(props);
    const html = ui.header + screen(props,ui) + ui.dialog;
    assert.match(ui.header, /href="#main" class="skip"/);
    assert.match(ui.header, /aria-controls="nav" aria-expanded="false"/);
    assert.match(ui.dialog, /aria-labelledby="book-title"/);
    for (const [,id] of html.matchAll(/<(?:input|textarea|select)\b[^>]*\bid="([^"]+)"/g)) {
      assert.ok(html.includes('for="' + id + '"'), id);
    }
    for (const [,attrs,body] of html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)) {
      assert.ok(/aria-label="[^"]+"/.test(attrs) || body.replace(/<[^>]+>/g,'').trim());
    }
  }
});

test("Hekim görsellerinde açıklama, ölçüler ve yükleme önceliği var", () => {
  for (const entry of pages(root).filter(page => page.key === "home")) {
    const ui = shared({ ...entry, root, t:copy[entry.lang] });
    clinicians.forEach((person,i) => {
      const img = ui.photo(person, i===0);
      assert.ok(img.includes('alt="' + person.name + ', ' + person[entry.lang][0] + '"'));
      assert.match(img,/width="\d+" height="\d+"/);
      assert.match(img, i ? /loading="lazy"/ : /fetchpriority="high"/);
    });
  }
});
