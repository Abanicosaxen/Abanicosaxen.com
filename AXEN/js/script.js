(() => {
  "use strict";

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#main-nav");

  // Menú móvil accesible: abre/cierra y se repliega al elegir una sección.
  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", () => {
        navigation.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Abrir menú");
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        navigation.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Abrir menú");
        menuButton.focus();
      }
    });
  }

  // Completa el año del pie de página.
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Feed de Instagram mediante SociableKIT (opción externa).
  // Después de crear el widget, pega aquí el data-embed-id que entrega SociableKIT.
  const SOCIABLEKIT_EMBED_ID = "PEGAR_AQUI_EL_ID_DEL_WIDGET";
  const instagramContainer = document.querySelector("#instagram-widget-container");
  const hasInstagramWidgetId = SOCIABLEKIT_EMBED_ID && !SOCIABLEKIT_EMBED_ID.includes("PEGAR_AQUI");

  if (instagramContainer && hasInstagramWidgetId) {
    instagramContainer.innerHTML = "";
    const feed = document.createElement("div");
    feed.className = "sk-instagram-feed";
    feed.dataset.embedId = SOCIABLEKIT_EMBED_ID;
    instagramContainer.appendChild(feed);

    const widgetScript = document.createElement("script");
    widgetScript.src = "https://widgets.sociablekit.com/instagram-feed/widget.js";
    widgetScript.defer = true;
    widgetScript.async = true;
    document.body.appendChild(widgetScript);
  }

  // Los botones de cada modelo llevan al formulario y preseleccionan el producto.
  const modelSelect = document.querySelector("#model");
  document.querySelectorAll(".quote-model").forEach((button) => {
    button.addEventListener("click", () => {
      if (modelSelect) modelSelect.value = button.dataset.model || "";
      document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => document.querySelector("#name")?.focus({ preventScroll: true }), 550);
    });
  });

  // Validación y construcción del enlace wa.me.
  const form = document.querySelector("#quote-form");
  const errorBox = document.querySelector("#form-error");

  function normalizePhone(value) {
    return value.replace(/[^\d+]/g, "");
  }

  function validPhone(value) {
    const digits = value.replace(/\D/g, "");
    // Acepta números nacionales de 10 dígitos o internacionales de 11 a 15.
    return /^\d{10}$/.test(digits) || /^\d{11,15}$/.test(digits);
  }

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      errorBox.textContent = "";

      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const phone = normalizePhone(String(data.get("phone") || "").trim());
      const city = String(data.get("city") || "").trim();
      const email = String(data.get("email") || "").trim();

      if (!name || !phone || !city) {
        errorBox.textContent = "Completa los campos obligatorios: nombre, teléfono y ciudad.";
        (!name ? document.querySelector("#name") : !phone ? document.querySelector("#phone") : document.querySelector("#city")).focus();
        return;
      }
      if (!validPhone(phone)) {
        errorBox.textContent = "Ingresa un teléfono válido: 10 dígitos nacionales o entre 11 y 15 dígitos internacionales.";
        document.querySelector("#phone").focus();
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errorBox.textContent = "Revisa el formato del correo electrónico.";
        document.querySelector("#email").focus();
        return;
      }

      const destination = String(data.get("destination") || "573012953600");
      const fields = [
        "Hola, deseo solicitar una cotización de abanicos industriales AXEN.",
        "",
        `Nombre: ${name}`,
        `Teléfono / WhatsApp: ${phone}`,
        `Ciudad: ${city}`,
        `Correo: ${email || "No indicado"}`,
        `Empresa: ${String(data.get("company") || "").trim() || "No indicada"}`,
        `Modelo de interés: ${String(data.get("model") || "").trim() || "Por definir"}`,
        `Tipo de espacio: ${String(data.get("space") || "").trim() || "No indicado"}`,
        `Proyecto: ${String(data.get("message") || "").trim() || "Sin descripción adicional"}`
      ];
      const whatsappUrl = `https://wa.me/${destination}?text=${encodeURIComponent(fields.join("\n"))}`;

      // Abre WhatsApp; el usuario revisa y confirma el envío desde su aplicación.
      const newWindow = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      if (!newWindow) window.location.href = whatsappUrl;
    });
  }


  // Galería de aplicaciones: abre un modal con imagen ampliada y descripción.
  const applicationDialog = document.querySelector("#application-dialog");
  const dialogImage = document.querySelector("#application-dialog-image");
  const dialogTitle = document.querySelector("#application-dialog-title");
  const dialogDescription = document.querySelector("#application-dialog-description");
  const dialogClose = document.querySelector(".dialog-close");

  document.querySelectorAll(".application-card").forEach((card) => {
    card.addEventListener("click", () => {
      if (!applicationDialog || typeof applicationDialog.showModal !== "function") return;
      dialogImage.src = card.dataset.image;
      dialogImage.alt = card.dataset.title || "Aplicación AXEN";
      dialogTitle.textContent = card.dataset.title || "";
      dialogDescription.textContent = card.dataset.description || "";
      applicationDialog.showModal();
    });
  });

  dialogClose?.addEventListener("click", () => applicationDialog?.close());
  applicationDialog?.addEventListener("click", (event) => {
    if (event.target === applicationDialog) applicationDialog.close();
  });
  applicationDialog?.querySelector(".dialog-quote")?.addEventListener("click", () => {
    applicationDialog.close();
  });

  // Animación discreta de entrada. Si el navegador no soporta IntersectionObserver,
  // el contenido permanece visible.
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealTargets = document.querySelectorAll(".about-copy, .model-card, .table-wrap, .general-features, .benefit, .application-card, .contact-card");
  if (!reduceMotion && "IntersectionObserver" in window) {
    revealTargets.forEach((element) => element.classList.add("reveal"));
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((element) => observer.observe(element));
  }
})();
