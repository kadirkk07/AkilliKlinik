import { clinicians } from "./content.js";
import { languageLink, pageUrl } from "./routes.js";

const paths = {
  arrow:"M4 12h16m-7-7 7 7-7 7", back:"M20 12H4m7-7-7 7 7 7", up:"M5 19 19 5M6 5h13v13",
  menu:"M3 8h18M3 16h18", close:"m5 5 14 14M5 19 19 5",
  calendar:"M7 2v4m10-4v4M3 10h18M5 4h14q2 0 2 2v13q0 2-2 2H5q-2 0-2-2V6q0-2 2-2Zm3 10h2m4 0h2m-8 3h2",
  globe:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2c6 5 6 15 0 20C6 17 6 7 12 2",
  heart:"M3 10C1 4 7 1 12 6c5-5 11-2 9 4M4 15l8 6 8-6M1 12h6l2.5-4.5 4 9 2.5-4.5h7",
  scope:"M5 3H3v5a5 5 0 0 0 10 0V3h-2M5 2v2m6-2v2M8 13v2a5.5 5.5 0 1 0 11 0v-2M21.5 10.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",
  baby:"M3.5 10a8.7 8.7 0 0 1 17 0c3.2.1 3.2 5 0 5a9 9 0 0 1-17 0c-3.2 0-3.2-5 0-5M9 12v.7m6-.7v.7M10 16q2 2 4 0M12 3.5c-5 4 3 6 2 2",
  pin:"M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  plus:"M12 4v16M4 12h16", check:"M4 12l5 5L20 6", clock:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2"
};
export function icon(name) {
  return `<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
}

export function shared({root, key, lang, t}) {
  const url = id => pageUrl(root, id, lang).pathname;
  const asset = file => new URL(file, root).pathname;
  const logo = `<a class="logo" href="${url('home')}"><img width="42" height="42" src="${asset('mark.svg')}" alt="">Nora<span>Klinik</span></a>`;
  const links = Object.entries(t.nav).map(([id, label]) =>
    `<a href="${url(id)}" ${key === id ? 'aria-current="page"' : ''}>${label}</a>`).join("");
  const book = (id="",cls="") => `<button type="button" class="btn ${cls}" data-book="${id}" aria-haspopup="dialog">${icon('calendar')}${t.book}</button>`;
  const sw = languageLink(root, key, lang);
  const header = `<a href="#main" class="skip">${t.skip}</a>
    <header><div class="wrap bar">${logo}
      <nav id="nav" aria-label="${t.menu}">${links}${book("", "inside-menu")}</nav>
      <div class="actions"><a class="switch" href="${sw.href}" lang="${sw.lang}" hreflang="${sw.lang}" aria-label="${t.other}">${icon('globe')}${sw.lang.toUpperCase()}</a>
      ${book("","compact")}<button id="toggle" aria-controls="nav" aria-expanded="false" aria-label="${t.expanded}" data-open="${t.expanded}" data-close="${t.collapse}">${icon('menu')}${icon('close')}</button></div>
    </div></header>`;
  const footer = `<footer><div class="wrap"><div class="foot-nav">${logo}<nav aria-label="${t.menu} 2">${links}</nav></div>
    <div class="note"><span>© 2026 Nora Klinik</span><span>${t.demo}</span></div></div></footer>`;
  const dialog = `<dialog aria-labelledby="book-title"><div class="modal">
    <button class="round dismiss" aria-label="${t.close}" data-dismiss>${icon('close')}</button>
    <h2 id="book-title" tabindex="-1" data-plan="${t.plan}" data-done="${t.confirm}">${t.plan}</h2>
    <p class="small">${t.notice}</p>
    <form id="booking"><label for="department">${t.dept}</label><select id="department" required>
    ${clinicians.map(d=>`<option value="${d.id}">${d[lang][0]} · ${d.name}</option>`).join("")}</select>
    <label for="day">${t.day}</label><select id="day" required></select>
    <fieldset><legend>${t.time}</legend><div id="times"></div></fieldset>
    <button class="btn" type="submit" disabled>${t.summary}${icon('arrow')}</button></form>
    <div id="summary" hidden><p></p><button class="btn" data-dismiss>${t.done}${icon('check')}</button><button class="text-link" id="edit">${t.edit}</button></div>
    </div></dialog>`;
  const photo = (d, first=false) => `<img src="${asset(d.id + '.webp')}" width="618" height="836" alt="${d.name}, ${d[lang][0]}" ${first ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
  return { header, footer, dialog, url, asset, book, photo };
}
