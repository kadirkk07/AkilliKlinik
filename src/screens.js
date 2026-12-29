import { clinicians } from "./content.js";
import { contactForm } from "./contact.js";
import { icon } from "./ui.js";

export function screen({key, t, lang}, {url, photo, book}) {
  const intro = (title, lead) => `<div class="intro"><div class="wrap"><h1>${title}</h1><p>${lead}</p></div></div>`;
  if (key === "home") return `
    <section class="hero wrap">
      <div class="hero-text">
        <div class="eyebrow"><span></span>${t.eyebrow}</div>
        <h1>${t.hero[0]} <em>${t.hero[1]}</em></h1>
        <p>${t.lead[0]} <span>${t.lead[1]}</span></p>
        <div class="cta">${book()}<a class="text-link doctor-link" href="${url('doctors')}">${t.browse}${icon('arrow')}</a></div>
      </div>
      <div class="gallery" role="group" aria-label="${t.carousel}">
        <div aria-live="polite" aria-atomic="true">${clinicians.map((d,i)=>`
          <figure ${i ? 'hidden' : ''}>${photo(d,!i)}
            <figcaption><strong>${d.name}</strong><span>${d[lang][0]}</span></figcaption>
          </figure>`).join('')}</div>
        <div class="arrows"><button class="round" aria-label="${t.previous}" data-step="-1">${icon('back')}</button>
        <button class="round" aria-label="${t.next}" data-step="1">${icon('arrow')}</button></div>
        <svg aria-hidden="true" class="pulse" viewBox="0 0 160 90"><path d="M5 50H40L57 32L72 77L93 7L109 50H155" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </div>
    </section>
    <section class="specialties"><div class="wrap"><div class="heading"><h2>${t.departments}</h2>
      <a class="text-link" href="${url('departments')}">${t.all}${icon('arrow')}</a></div>
      <div class="grid">${clinicians.map(d=>`<a class="specialty" href="${url('departments')}#${d.id}">
        <span class="pictogram">${icon(d.icon)}</span><h3>${d[lang][0]}</h3>${icon('up')}<p>${d[lang][1]}</p></a>`).join("")}</div>
    </div></section>`;
  if (key === "departments") return intro(t.departments,t.departmentLead) + `
    <div class="wrap dept-list">${clinicians.map(d=>`
      <article id="${d.id}" class="dept">
        <div><span class="pictogram">${icon(d.icon)}</span><h2>${d[lang][0]}</h2>
          <p>${d[lang][1]}</p><h3>${t.prepare}</h3><p>${d[lang][2]}</p></div>
        <div class="person"><a href="${url("doctors")}#${d.id}">${photo(d)}
          <span><strong>${d.name}</strong><span>${t.see} ↗</span></span></a>${book(d.id)}</div>
      </article>`).join("")}</div>`;
  if (key === "doctors") return intro(t.doctors,t.doctorLead) + `
    <div class="wrap grid profiles">${clinicians.map((d,i)=>`
      <article id="${d.id}" class="profile">${photo(d,!i)}
        <h2>${d.name}</h2><a class="text-link" href="${url('departments')}#${d.id}">${d[lang][0]}${icon('up')}</a>
        <p><strong>${t.languages}</strong><br>${d[lang][3]}</p>${book(d.id)}</article>`).join("")}</div>`;
  if (key === "contact") return intro(t.contact,t.contactLead) + `
    <div class="wrap contact">
      <div><section><h2>${t.hours}</h2><p class="location">${icon("pin")}${t.location}</p>
        <dl>${[[t.weekdays,'09.00 – 18.00'],[t.saturday,'09.00 – 13.00'],[t.sunday,t.closed]].map(([day,time])=>`<div><dt>${day}</dt><dd>${time}</dd></div>`).join("")}</dl></section>
        <section><h2>${t.faq}</h2>${t.questions.map(([q,a])=>`<details><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`).join('')}</section>
      </div><section class="panel"><h2>${t.write}</h2>${contactForm(lang)}</section>
    </div>`;
  return `<section class="wrap error-page"><div class="error-code" aria-label="404">4${icon('heart')}4</div>
    <h1>${t.missing}</h1><p>${t.lost}</p><div class="cta"><a class="btn" href="${url('home')}">${icon('back')}${t.back}</a>
    <a class="text-link" href="${url('departments')}">${t.departments}${icon('arrow')}</a></div></section>`;
}
