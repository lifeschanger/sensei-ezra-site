// Adapted from lifeschanger/yinyum-site. English attributes double as no-JS defaults.
(() => {
  const key = "sensei-ezra-lang";
  const buttons = document.querySelectorAll("[data-lang-btn]");
  const desc = document.querySelector("#desc");
  const englishDescription = desc.content;
  const attributes = [];
  for (const [data, attr] of [
    ["data-alt-ru", "alt"],
    ["data-label-ru", "aria-label"],
  ]) {
    for (const node of document.querySelectorAll(`[${data}]`)) {
      attributes.push({
        node,
        attr,
        en: node.getAttribute(attr),
        ru: node.getAttribute(data),
      });
    }
  }

  function apply(lang) {
    document.documentElement.lang = lang;
    document.title =
      lang === "ru"
        ? "Памяти сэнсэя Терри Эзры · 1945–2022"
        : "Terry Ezra Sensei · 1945–2022";
    desc.content =
      lang === "ru"
        ? "Памяти нашего учителя айкидо Терри Эзры. Его жизнь, статьи, записи занятий и воспоминания учеников."
        : englishDescription;
    for (const button of buttons) {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.langBtn === lang),
      );
    }
    for (const item of attributes)
      item.node.setAttribute(item.attr, item[lang]);
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const lang = button.dataset.langBtn;
      try {
        localStorage.setItem(key, lang);
      } catch {
        // The switch still works without storage.
      }
      apply(lang);
    });
  }
  apply(document.documentElement.lang);
})();

// Keep film titles and links usable even when the preview host is unavailable.
for (const image of document.querySelectorAll(".still img")) {
  const hideThumbnail = () => {
    image.hidden = true;
  };
  image.addEventListener("error", hideThumbnail, { once: true });
  if (image.complete && !image.naturalWidth) hideThumbnail();
}
