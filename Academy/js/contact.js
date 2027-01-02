(() => {
  "use strict";

  // EmailJS uses this browser-public configuration to select existing templates.
  const settings = {
  "publicKey": "45btfUbn-AW7s_4YC",
  "quick": {
    "service": "service_bvkx7np",
    "template": "template_rtvytwi"
  },
  "dedicated": {
    "service": "service_3xgeiwp",
    "template": "template_icdnl3f"
  }
};
  const { emailjs, TPSLanguage } = window;
  if (typeof emailjs?.send !== "function") return;

  for (const form of document.querySelectorAll("form[data-academy-contact]")) {
    const template = settings[form.dataset.academyContact];
    const submit = form.querySelector('[type="submit"]');

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (submit.disabled || !form.reportValidity()) return;

      const fields = Object.fromEntries(
        Array.from(new FormData(form), ([name, value]) => [name, value.trim()]),
      );
      if (Object.values(fields).some((value) => !value)) {
        alert(TPSLanguage.translate("Por favor, completa todos los campos."));
        return;
      }

      submit.disabled = true;
      try {
        await emailjs.send(template.service, template.template, fields, { publicKey: settings.publicKey });
        form.reset();
        alert(TPSLanguage.translate("Mensaje enviado correctamente."));
      } catch {
        alert(TPSLanguage.translate("No se pudo enviar el mensaje. Inténtalo de nuevo."));
      } finally {
        submit.disabled = false;
      }
    });

    submit.disabled = false;
  }
})();
