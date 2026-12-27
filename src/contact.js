const labels = {
  tr: {
    name: "Adınız ve soyadınız", email: "E-posta adresiniz", message: "Mesajınız",
    submit: "Gönder",
    note: "Bu bir tanıtım formudur. Denemek için örnek bilgiler kullanın. Tüm alanlar zorunludur.",
    success: "Form doğru dolduruldu. Deneme tamamlandı, bilgileriniz gönderilmedi.",
    noScript: "Formu denemek için JavaScript’i etkinleştirin."
  },
  en: {
    name: "Full name", email: "Email address", message: "Message",
    submit: "Send",
    note: "This is a demo form. Use sample details to try it out. All fields are required.",
    success: "Form validated. This was a trial and your details were not sent.",
    noScript: "Enable JavaScript to try the form."
  }
};

export function contactForm(lang) {
  const t = labels[lang];
  return `<form class="contact-form" data-contact aria-describedby="form-note" method="dialog">
    <p id="form-note">${t.note}</p>
    <label for="name">${t.name}</label>
    <input id="name" name="name" type="text" autocomplete="name" maxlength="120"
           required aria-describedby="name-error">
    <span id="name-error" class="field-error"></span>
    <label for="email">${t.email}</label>
    <input id="email" name="email" type="email" autocomplete="email" maxlength="254"
           required aria-describedby="email-error">
    <span id="email-error" class="field-error"></span>
    <label for="message">${t.message}</label>
    <textarea id="message" name="message" rows="5" maxlength="1500"
              required aria-describedby="message-error"></textarea>
    <span id="message-error" class="field-error"></span>
    <button class="btn" type="submit" disabled>${t.submit}</button>
    <p role="status" data-success="${t.success}"></p>
    <noscript>${t.noScript}</noscript>
  </form>`;
}
