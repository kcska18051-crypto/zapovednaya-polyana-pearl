(() => {
  const header = document.querySelector("header");
  const trigger = header.querySelector("#findToggle");
  const panel = header.querySelector("#findPanel");
  const input = panel.querySelector("input");
  const results = panel.querySelector(".findResults");
  const compact = matchMedia("(max-aspect-ratio:1/1),(max-width:950px)");
  header.querySelector(".catalogTrigger").onclick = () =>
    compact.matches ? menu() : catalog();
  const entries = [
    ...library.map(([label], j) => ({ label, open: () => range(j) })),
    ...window.productSearch,
  ];
  const normalize = (s) =>
    s.toLowerCase().replaceAll("ё", "е").replace(/[-·]/g, " ").trim();
  function close(restore = true) {
    if (panel.inert) return;
    header.classList.remove("finding");
    panel.inert = true;
    trigger.setAttribute("aria-expanded", "false");
    if (restore) trigger.focus({ preventScroll: true });
  }
  function render() {
    const term = normalize(input.value);
    results.replaceChildren();
    const hint = document.createElement("small");
    hint.textContent = term ? "Результаты поиска" : "Популярные запросы";
    results.append(hint);
    const matches = term
      ? entries.filter((item) =>
          term
            .split(/\s+/)
            .every((word) => normalize(item.label).includes(word)),
        )
      : ["Крем для век", "Тоник", "Every Skin"].map((label) => ({
          label,
          open() {
            input.value = label;
            render();
            input.focus();
          },
        }));
    if (!matches.length)
      hint.textContent = "Ничего не найдено. Попробуйте другое название.";
    matches.forEach((item) => {
      const button = document.createElement("button");
      button.textContent = item.label;
      button.onclick = () => {
        if (term) close();
        item.open();
      };
      results.append(button);
    });
  }
  trigger.onclick = () => {
    header.classList.add("finding");
    panel.inert = false;
    trigger.setAttribute("aria-expanded", "true");
    input.value = "";
    render();
    input.focus({ preventScroll: true });
  };
  panel.querySelector("button").onclick = () => close();
  input.oninput = render;
  panel.onkeydown = (e) => {
    e.stopPropagation();
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
    if (e.key === "Enter" && e.target === input) {
      e.preventDefault();
      results.querySelector("button")?.click();
    }
    if (["ArrowDown", "ArrowUp"].includes(e.key)) {
      e.preventDefault();
      const buttons = [input, ...results.querySelectorAll("button")];
      buttons[
        (buttons.indexOf(e.target) +
          (e.key === "ArrowDown" ? 1 : -1) +
          buttons.length) %
          buttons.length
      ].focus();
    }
  };
  document.addEventListener("pointerdown", (e) => {
    if (!panel.contains(e.target) && !trigger.contains(e.target)) close(false);
  });
  document.addEventListener("focusin", (e) => {
    if (!panel.contains(e.target) && !trigger.contains(e.target)) close(false);
  });
})();
