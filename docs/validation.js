const messages = {
  tr: {
    name: "Adınızı yazın.",
    email: "E-posta adresinizi yazın.",
    format: "Adresinizi ad@ornek.com biçiminde yazın.",
    message: "İletmek istediğiniz mesajı yazın."
  },
  en: {
    name: "Enter your name.",
    email: "Enter your email address.",
    format: "Enter an email address such as name@example.com.",
    message: "Write a message."
  }
};

export function validate(fields, lang) {
  const text = messages[lang];
  const errors = {};
  if (!fields.name.trim()) errors.name = text.name;
  const address = fields.email.trim();
  if (!address) errors.email = text.email;
  else if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/u.test(address)) errors.email = text.format;
  if (!fields.message.trim()) errors.message = text.message;
  return errors;
}
