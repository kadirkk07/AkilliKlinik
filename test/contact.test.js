import test from "node:test";
import assert from "node:assert/strict";
import { validate } from "../src/validation.js";
import { contactForm } from "../src/contact.js";

const valid = { name: "Çınar Örnek", email: "deneme+1@example.org", message: "Çalışma saatleriniz nedir?" };

test("Geçerli Türkçe karakterler ve e-posta artı etiketi kabul edilir", () => {
  for (const lang of ["tr", "en"]) assert.deepEqual(validate(valid, lang), {});
});

test("Boşluklar ve boş alanlar iki dilde alan bazında açıklanır", () => {
  const blank = { name: " ", email: "", message: "\n " };
  const tr = validate(blank, "tr");
  const en = validate(blank, "en");
  assert.deepEqual(Object.keys(tr), ["name", "email", "message"]);
  for (const key in tr) {
    assert.ok(en[key]);
    assert.notEqual(tr[key], en[key]);
  }
});

test("Geçersiz adreslerde diğer alanlar hatalı işaretlenmez", () => {
  for (const email of ["abc", "abc@", "abc@x", "a @b.c", "x@y..com", "x@@y.com"]) {
    const errors = validate({ ...valid, email }, "tr");
    assert.deepEqual(Object.keys(errors), ["email"]);
    assert.match(errors.email, /ad@ornek.com/);
  }
});

test("Her alanın etiketi, hata bağlantısı ve ortak bir sonuç bölgesi bulunur", () => {
  for (const lang of ["tr", "en"]) {
    const html = contactForm(lang);
    for (const key of ["name", "email", "message"]) {
      assert.ok(html.includes('for="' + key + '"'));
      assert.ok(html.includes('aria-describedby="' + key + '-error"'));
      assert.ok(html.includes('id="' + key + '-error"'));
    }
    assert.ok(html.includes('role="status"'));
  }
});
