const one = selector => document.querySelector(selector);
const toggle = one("#toggle");
const nav = one("#nav");

function menu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? toggle.dataset.close : toggle.dataset.open);
  nav.classList.toggle("open", open);
  if (open) nav.querySelector("a").focus({preventScroll:true});
}
toggle.addEventListener("click", () => menu(!nav.classList.contains("open")));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    menu(false);
    toggle.focus();
  }
});
document.addEventListener("click", event => {
  if (!toggle.contains(event.target) && nav.classList.contains("open")) menu(false);
});
document.addEventListener("focusin", event => {
  if (!one("header").contains(event.target)) menu(false);
});
matchMedia("(min-width: 960px)").addEventListener("change", () => menu(false));

const sw = one(".switch");
if (document.querySelector(".error-page") && location.pathname.startsWith(sw.pathname.split("en/404.html")[0] + "en/") && document.documentElement.lang === "tr") {
  location.replace(sw.href);
}
if (["#derya", "#mert", "#seda"].includes(location.hash)) sw.hash = location.hash;
addEventListener("hashchange", () => {
  sw.hash = ["#derya", "#mert", "#seda"].includes(location.hash) ? location.hash : "";
});

const figures = [...document.querySelectorAll(".gallery figure")];
let current = 0;
for (const arrow of document.querySelectorAll("[data-step]")) {
  arrow.addEventListener("click", () => {
    figures[current].hidden = true;
    current = (current + Number(arrow.dataset.step) + figures.length) % figures.length;
    figures[current].hidden = false;
  });
}

// Örnek saatler tarayıcıda üretilir. Randevu verisi gönderilmez.
const dialog = one("dialog");
const booking = one("#booking");
const day = one("#day");
const department = one("#department");
const heading = one("#book-title");
const summary = one("#summary");
const send = booking.querySelector("button");
const locale = document.documentElement.lang === "tr" ? "tr-TR" : "en-GB";

function listDays() {
  const formatter = new Intl.DateTimeFormat(locale, { weekday: "long", month: "long", day: "numeric", timeZone:"UTC" });
  const localDate = new Date().toLocaleDateString("sv-SE", { timeZone:"Europe/Istanbul" });
  const date = new Date(localDate + "T12:00:00Z");
  day.replaceChildren();
  while (day.options.length < 7) {
    date.setUTCDate(date.getUTCDate() + 1);
    if (date.getUTCDay() === 0) continue;
    const option = new Option(formatter.format(date), date.toISOString().slice(0,10));
    option.dataset.saturday = String(date.getUTCDay() === 6);
    day.add(option);
  }
}

function listTimes() {
  const hours = ["09.00","10.30","11.45"];
  if (day.selectedOptions[0].dataset.saturday !== "true") hours.push("13.30","15.00","16.30");
  send.disabled = true;
  one("#times").innerHTML = hours.map(time =>
    `<label><input type="radio" name="time" value="${time}" required><span>${time}</span></label>`
  ).join("");
}

function showSummary(visible) {
  booking.hidden = visible;
  summary.hidden = !visible;
  heading.textContent = visible ? heading.dataset.done : heading.dataset.plan;
  heading.focus();
}

for (const button of document.querySelectorAll("[data-book]")) {
  button.addEventListener("click", () => {
    listDays();
    department.selectedIndex = current;
    if (button.dataset.book) department.value = button.dataset.book;
    listTimes();
    if (nav.contains(button)) { menu(false); toggle.focus(); }
    dialog.showModal();
    showSummary(false);
  });
}
for (const close of dialog.querySelectorAll("[data-dismiss]")) {
  close.addEventListener("click", () => dialog.close());
}
dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
department.addEventListener("change", listTimes);
day.addEventListener("change", listTimes);
one("#times").addEventListener("change", () => { send.disabled = false; });
booking.addEventListener("submit", e => {
  e.preventDefault();
  const time = new FormData(booking).get("time");
  summary.querySelector("p").textContent =
    department.selectedOptions[0].text + "\n" + day.selectedOptions[0].text + " · " + time;
  showSummary(true);
});
one("#edit").addEventListener("click", () => showSummary(false));
