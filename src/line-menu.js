(() => {
  const side = q(".catalogSide"),
    list = q("#sectionsList"),
    mobile = matchMedia("(max-width:980px)");
  function toggle(open) {
    side.classList.toggle("expanded", open);
    list.hidden = !open;
    all(".sectionsToggle").forEach((b) =>
      b.setAttribute("aria-expanded", open),
    );
  }
  toggle(!mobile.matches);
  mobile.addEventListener("change", () => toggle(!mobile.matches));
  all(".sectionsToggle").forEach(
    (b) => (b.onclick = () => toggle(list.hidden)),
  );
  side.addEventListener("click", (e) => {
    if (mobile.matches && list.contains(e.target)) toggle(false);
  });
  q("[data-hits]").onclick = () => {
    if (mobile.matches) toggle(false);
    location.assign("catalog.html#goods");
  };
  const names = ["Liposome", "Every Skin", "PDRN", "Ретинол", "Lifting Lux"];

  all("[data-line]").forEach(
    (b) =>
      (b.onclick = () => {
        const i = Number(b.dataset.line);
        if (i === 0 && q("#selection")) q("#selection").scrollIntoView();
        else if (i < 3) range(i);
        else
          openPanel(
            "<h2>" +
              names[i] +
              "</h2><p>Информация о линейке готовится к публикации.</p>",
          );
      }),
  );

  q("[data-new-products]").onclick = () => location.assign("catalog.html#new");
})();
